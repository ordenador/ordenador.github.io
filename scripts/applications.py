"""Local, single-column application PDFs from the same bilingual CV data.

Run pnpm run applications. These are deliberately kept outside the public dist.
"""
import asyncio
import json
import re
import subprocess
from html import escape
from io import BytesIO
from pathlib import Path

from playwright.async_api import async_playwright
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'output' / 'pdf'
CSS = (ROOT / 'scripts/applications.css').read_text()

# Each short version selects responsibilities from the same four recent roles.
# The complete single-column version includes every role.
SELECTIONS = {
    'executive': ('AI Platform & Engineering Leader', {0: [0, 1], 1: [0, 1, 2], 2: [0], 3: [0]}),
    'engineering': ('Engineering Leadership · Platforms & DevOps', {0: [1, 3], 1: [0], 2: [0, 1], 3: [0, 1]}),
    'applied-ai': ('Applied AI · Generative AI & Agents', {0: [0, 2], 1: [0, 1, 2], 2: [2], 3: [1]}),
}


def load_data(locale):
    # Node resolves the shared data and Spanish overrides exactly as the site does.
    module = f"""
        import {{ resumeData }} from './src/data/resume.{locale}.js';
        import {{ labels }} from './src/i18n/labels.js';
        console.log(JSON.stringify([resumeData, labels.{locale}]));
    """
    return json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', module], cwd=ROOT
    ))


def render(data, labels, locale, version):
    full = version == 'ats'
    person = data['personalInfo']
    contact = person['contact']
    sections = labels['sections']
    roles = data['experience']
    if full:
        title = person['title']
        selected = {i: range(len(job['responsibilities'])) for i, job in enumerate(roles)}
    else:
        title, selected = SELECTIONS[version]
    links = ' · '.join(f'<a href="{link["url"]}">{link["display"]}</a>' for link in data['socialLinks'])
    email = contact['email']
    phone = contact['phone']
    digits = re.sub(r'[^+0-9]', '', phone)
    heading = sections['experience'] if full else ('Experiencia seleccionada' if locale == 'es' else 'Selected experience')
    highlights = ''.join(
        f'<p><strong>{escape(item["title"])}.</strong> {escape(item["detail"])}</p>'
        for item in data['highlights']
    )
    html = [f"""<!doctype html><html lang="{locale}"><head><meta charset="utf-8">
        <title>{person['name']} | {escape(title)}</title><style>{CSS}</style></head>
        <body>
        <header><h1>{person['name']}</h1><p class="title">{escape(title)}</p>
        <p>{contact['location']} · <a href="mailto:{email}">{email}</a> · <a href="tel:{digits}">{phone}</a></p>
        <p>{links}</p></header>
        <p class="profile">{data['profile']['text']}</p>
        <h2>{sections['highlights']}</h2><div class="highlights">{highlights}</div>
        <h2>{heading}</h2>"""]
    for index, lines in selected.items():
        job = roles[index]
        bullets = ''.join(f'<li>{escape(job["responsibilities"][i])}</li>' for i in lines)
        html.append(f"""<article><h3>{escape(job['title'])}</h3>
            <p class="company">{escape(job['company'])} · {job['period']}</p>
            <ul>{bullets}</ul></article>""")
    html.append(f'<h2>{sections["education"]}</h2>')
    for index, degree in enumerate(data['education']):
        if full or index != 1:
            html.append(f'<p><b>{escape(degree["degree"])}</b> · {degree["institution"]} · <span>{degree["period"]}</span></p>')
    html.append('<h2>Habilidades</h2>' if locale == 'es' else '<h2>Skills</h2>')
    skills = data['skills']
    if full:
        for group, items in skills.items():
            html.append(f'<p><b>{labels["skillCategories"][group]}</b> · {escape("\u00a0· ".join(items))}</p>')
    else:
        group = 'Change Maker' if version == 'engineering' else 'IT'
        html.append(f'<p>{escape("\u00a0· ".join(skills[group]))}</p>')
    languages = ' · '.join(f'{item["name"]} ({item["level"]})' for item in data['languages'])
    html.append(f'<p class="languages"><b>{sections["languages"]}</b> · {languages}</p></body></html>')
    return ''.join(html)


def normalized(text):
    return re.sub(r'[^\w]', '', text).casefold()


async def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        page = await browser.new_page(offline=True)
        for locale in ('es', 'en'):
            data, labels = load_data(locale)
            for version in ('ats', *SELECTIONS):
                await page.set_content(render(data, labels, locale, version))
                pdf = await page.pdf(format='A4', prefer_css_page_size=True, print_background=True, tagged=True)
                pages = PdfReader(BytesIO(pdf)).pages
                name = f'mario_faundez_{version}.{locale}.pdf'
                if len(pages) != (2 if version == 'ats' else 1):
                    raise ValueError(f'{name}: unexpected pagination ({len(pages)})')
                # Check reading order across the entire document.
                visible = normalized(await page.locator('body').inner_text())
                extracted = normalized(' '.join(sheet.extract_text() for sheet in pages))
                if visible != extracted or 'mar2026nov2026' not in extracted:
                    raise ValueError(f'{name}: PDF text differs from source or is out of date')
                (OUTPUT / name).write_bytes(pdf)
                print(f'PASS {name} (pages: {len(pages)}, source text in order)')
        await browser.close()


if __name__ == '__main__':
    asyncio.run(main())
