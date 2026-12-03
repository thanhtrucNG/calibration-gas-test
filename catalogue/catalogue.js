// Calibration gas catalogue (A4, EN + VI). Reads the same data as the landing page:
// products.json (list prices × PRICE_FACTOR), custom-mix.js (gases, balance gases, cylinders) and the site footer.
import { element } from '../src/lib/dom.js';
import { language, t } from '../src/lib/locale.js';
import { discounted } from '../src/lib/pricing.js';
import { formatPrice } from '../src/lib/storefront.js';
import { GASES, GAS_GROUPS, ON_REQUEST_GASES, BALANCE_GASES, CYLINDERS } from '../src/data/custom-mix.js';
import { createFooter } from '../src/components/footer.js';

const vi = language === 'vi';
const L = (en, viText) => (vi ? viText : en);
const nameOf = item => (vi ? item.name_vi : item.name_en);

async function build() {
  const products = (await (await fetch('./src/data/products.json')).json())
    .map(product => ({ ...product, prices: discounted(product.prices) }));
  const currency = vi ? 'VND' : 'USD';
  const sheet = document.querySelector('#sheet');

  // Header band: sky + logo + document title.
  const header = element('header', 'cat-header');
  const logo = element('img', 'cat-logo');
  logo.src = './assets/handyman-logo.png';
  logo.alt = 'Handyman — Where jobs get done';
  header.append(logo, element('p', 'cat-doc', L('Product catalogue', 'Catalogue sản phẩm')));

  // Hero: navy over the offshore photo, as on the landing page.
  const hero = element('section', 'cat-hero');
  const heroCopy = element('div', 'cat-hero-copy');
  const eyebrow = element('p', 'cat-eyebrow');
  eyebrow.append('CALIBRATION GAS ', element('span', '', 'BY HANDYMAN'));
  heroCopy.append(eyebrow, element('h1', '', t('CALIBRATION GAS CYLINDERS')),
    element('p', 'cat-hero-text', t('Cylinders for bump testing and calibrating gas detectors. Flexible in composition, concentration and size; refillable when needed.')));
  hero.append(heroCopy);

  // Standard mixtures: the 8 catalogue SKUs with the site's (discounted) prices.
  const standard = element('section', 'cat-block');
  standard.append(element('h2', 'cat-h2', L('Standard mixtures', 'Hỗn hợp tiêu chuẩn')));
  const table = element('table', 'cat-table');
  const head = element('tr');
  for (const label of [L('Mixture (balance N₂)', 'Hỗn hợp (nền N₂)'), L('Cylinder (refillable)', 'Bình (nạp lại được)'), L('Product code', 'Mã sản phẩm'), L('Unit price', 'Đơn giá')])
    head.append(element('th', '', label));
  table.append(element('thead'));
  table.tHead.append(head);
  const body = element('tbody');
  for (const product of products) {
    const row = element('tr');
    const price = element('td', 'cat-price', formatPrice(product.prices[currency], currency));
    row.append(element('td', 'cat-mix', vi ? product.composition_vi : product.composition_en),
      element('td', 'cat-cyl', vi ? product.cylinder_vi : product.cylinder_en),
      element('td', 'cat-code', product.barcode), price);
    body.append(row);
  }
  table.append(body);
  standard.append(table,
    element('p', 'cat-note', L('Prices exclude VAT and shipping. Certificate of Analysis included. Preparation tolerance ±10%, certified accuracy ±2%, stability 12 months.',
      'Giá chưa gồm VAT và phí vận chuyển. Kèm giấy chứng nhận phân tích. Dung sai pha chế ±10%, độ chính xác chứng nhận ±2%, sử dụng trong 12 tháng.')));

  // Custom mixtures: what the online builder offers.
  const custom = element('section', 'cat-block cat-custom');
  custom.append(element('h2', 'cat-h2', L('Custom mixtures — build your own', 'Hỗn hợp tùy chỉnh — tự phối')),
    element('p', 'cat-lead', L('Choose up to 10 gases and set each concentration in % or ppm (total up to 100%). The rest is filled with your balance gas. Order and see the price online.',
      'Chọn tối đa 10 loại khí, đặt nồng độ từng khí theo % hoặc ppm (tổng tối đa 100%). Phần còn lại là khí nền bạn chọn. Đặt hàng và xem giá trực tuyến.')));
  // Redesigned 2026-12-02: one column per gas group (formula + name per line), then a strip of options.
  const gasGrid = element('div', 'cat-gas-grid');
  for (const group of GAS_GROUPS) {
    const col = element('div', 'cat-gas-col');
    col.append(element('h3', 'cat-h3', vi ? group.name_vi : group.name_en));
    const list = element('ul', 'cat-gas-list');
    for (const gas of GASES.filter(item => item.group === group.id)) {
      const row = element('li');
      row.append(element('strong', '', gas.formula), element('span', '', nameOf(gas)));
      list.append(row);
    }
    col.append(list);
    gasGrid.append(col);
  }
  const options = element('dl', 'cat-options');
  for (const [term, value] of [
    [t('Balance gas'), BALANCE_GASES.map(nameOf).join(' · ')],
    [L('Cylinders', 'Bình'), `${CYLINDERS.map(c => c.size).join(' · ')} — ${(vi ? CYLINDERS[0].material_vi : CYLINDERS[0].material_en).toLowerCase()}, ${L('refillable', 'nạp lại được')}`],
    [L('On request', 'Theo yêu cầu'), `${ON_REQUEST_GASES.join(', ')} · ${L('other balance gases, sizes 1–34 L, valves, ISO 17025 / 17034 / NIST certificates', 'khí nền khác, dung tích 1–34 L, van, chứng nhận ISO 17025 / 17034 / NIST')}`],
  ]) {
    const cell = element('div');
    cell.append(element('dt', '', term), element('dd', '', value));
    options.append(cell);
  }
  custom.append(gasGrid, options, element('p', 'cat-note', L(
    'Choose concentrations to match your detector model, range and sensor. Custom mixtures are checked for feasibility before filling. On-request items: contact sales.',
    'Nồng độ chọn theo model máy, dải đo và cảm biến. Hỗn hợp tùy chỉnh được xác nhận khả năng phối trước khi nạp. Hạng mục theo yêu cầu: liên hệ sales.')));

  const footer = createFooter();
  footer.classList.add('cat-footer');
  footer.querySelector('.footer-legal')?.remove(); // catalogue keeps contacts only; the full legal footer is for the site
  sheet.append(header, hero, standard, custom, footer);
  document.title = L('Handyman Calibration Gas — Catalogue', 'Khí chuẩn Handyman — Catalogue');
  await document.fonts.ready;
  await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
  window.catalogueReady = true;
}

build();
