from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

out_dir = Path('public/certificates')
out_dir.mkdir(parents=True, exist_ok=True)

font_candidates = [
    'C:/Windows/Fonts/arial.ttf',
    'C:/Windows/Fonts/calibri.ttf',
    'C:/Windows/Fonts/tahoma.ttf',
    'C:/Windows/Fonts/georgia.ttf',
    'C:/Windows/Fonts/times.ttf',
    'C:/Windows/Fonts/dejavu-sans.ttf',
    'C:/Windows/Fonts/dejavu-serif.ttf',
]


def get_font(size, serif=False):
    candidates = []
    if serif:
        candidates += [p for p in font_candidates if any(k in p.lower() for k in ['georgia', 'times', 'dejavu-serif'])]
    else:
        candidates += [p for p in font_candidates if any(k in p.lower() for k in ['arial', 'calibri', 'tahoma', 'dejavu-sans'])]
    candidates += font_candidates
    for fp in candidates:
        path = Path(fp)
        if path.exists():
            return ImageFont.truetype(str(path), size=size)
    return ImageFont.load_default()


def save_cert(name, title_lines, subtitle_lines, body_lines, footer_text, accent, bg):
    width, height = 1600, 1000
    img = Image.new('RGB', (width, height), bg)
    draw = ImageDraw.Draw(img)

    # frame
    draw.rounded_rectangle((50, 50, width - 50, height - 50), radius=30, outline=accent, width=8, fill='#f8fafc')
    draw.rounded_rectangle((80, 80, width - 80, height - 80), radius=24, outline='#e2e8f0', width=2)

    # top ribbon
    draw.rounded_rectangle((100, 95, width - 100, 210), radius=18, fill='#0f172a')
    draw.text((width / 2, 150), title_lines[0], anchor='mm', font=get_font(70, serif=True), fill='#f8fafc')
    if len(title_lines) > 1:
        draw.text((width / 2, 190), title_lines[1], anchor='mm', font=get_font(28, serif=True), fill='#f8fafc')

    big_font = get_font(58, serif=True)
    mid_font = get_font(30)
    small_font = get_font(22)
    label_font = get_font(18)

    draw.text((width / 2, 350), subtitle_lines[0], anchor='mm', font=big_font, fill='#111827')
    if len(subtitle_lines) > 1:
        draw.text((width / 2, 420), subtitle_lines[1], anchor='mm', font=mid_font, fill='#111827')

    y = 500
    for line in body_lines:
        draw.text((width / 2, y), line, anchor='mm', font=small_font, fill='#374151')
        y += 42

    draw.line((220, 720, 640, 720), fill='#64748b', width=3)
    draw.line((960, 720, 1380, 720), fill='#64748b', width=3)

    draw.text((430, 790), 'Date', anchor='mm', font=label_font, fill='#374151')
    draw.text((1210, 790), 'Signature', anchor='mm', font=label_font, fill='#374151')
    draw.text((430, 835), footer_text['date'], anchor='mm', font=get_font(26), fill='#111827')
    draw.text((1210, 835), footer_text['signature'], anchor='mm', font=get_font(28, serif=True), fill='#111827')
    draw.text((1210, 880), footer_text['role'], anchor='mm', font=small_font, fill='#374151')

    badge = Image.new('RGBA', (180, 180), (0, 0, 0, 0))
    bd = ImageDraw.Draw(badge)
    bd.ellipse((20, 20, 160, 160), outline=accent, width=10, fill=(255, 255, 255, 190))
    bd.ellipse((48, 48, 132, 132), outline='#cbd5e1', width=8)
    bd.text((90, 90), 'C', anchor='mm', font=get_font(48, serif=True), fill='#111827')
    img.paste(badge, (1200, 110), badge)

    img.save(out_dir / name)


save_cert(
    'aicte-edunet.png',
    ['AICTE', 'edunet foundation'],
    ['CERTIFICATE', 'OF PARTICIPATION'],
    [
        'is proudly presented to',
        'Nitesh Gupta',
        'On successful participation in the Foundation course on',
        'Green Skills and Artificial Intelligence under Skills4Future Program',
        'at Lokmanya Tilak College of Engineering in March, 2025.'
    ],
    {'date': 'S4F25_138774', 'signature': 'Nagesh Singh', 'role': 'Chairman, Edunet Foundation'},
    '#d4a43d',
    '#f3f4f6',
)

save_cert(
    'data-science-internship.png',
    ['Certificate', 'of Completion'],
    ['NITESH MAHABEER GUPTA', ''],
    [
        'has successfully completed OJT on Job Training',
        'DATA SCIENCE & ANALYTICS INTERNSHIP',
        'With A+ Grade Performance,',
        'for a duration of 120 hours, at Imarticus Learning - Thane Branch',
        'We appreciate the Candidate\'s Active Participation and',
        'wish them every success in their future endeavours.'
    ],
    {'date': '18/02/2026 to 19/05/2026', 'signature': 'R S Salvi', 'role': 'SIGNATURE'},
    '#d4a43d',
    '#f3f4f6',
)

save_cert(
    'oracle-foundations-associate.png',
    ['ORACLE', 'University'],
    ['Oracle Certified Foundations Associate', 'Certificate of Recognition'],
    [
        'Nitesh Gupta',
        'Agentic AI Certified Foundations Associate',
        'This certifies that the above named is recognized by Oracle Corporation',
        'as an Oracle Certified Associate.'
    ],
    {'date': 'August 20, 2026', 'signature': 'Gary N Miller', 'role': 'Customer Success Officer, EVP CSS'},
    '#d97706',
    '#f3f4f6',
)

save_cert(
    'ibm-skillsbuild.png',
    ['IBM', 'SkillsBuild'],
    ['This certificate is presented to', 'Nitesh Gupta'],
    [
        'for the completion of',
        'From Learner to Builder: Become an AI Agent Architect',
        '(PLAN-3B7347E6D3C0)',
        'According to the Your Learning Builder - Plans system of record',
        'Completion date: 03 Jul 2025 (GMT)'
    ],
    {'date': '03 Jul 2025 (GMT)', 'signature': 'IBM SkillsBuild', 'role': 'Completion Certificate'},
    '#d4a43d',
    '#f3f4f6',
)

print('Generated PNG files:')
for f in sorted(out_dir.glob('*.png')):
    print(' -', f.name)
