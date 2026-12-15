(() => {
  const find = s => document.querySelector(s)
  const code = new URLSearchParams(location.search).get('model')?.toUpperCase()
  const item = catalog.find(p => p.code === code) || catalog[0]
  const title = [item.code, item.title, item.level].join(' ').trim()

  document.title = title + ' | PT ROBOTICS'
  find('#stage').dataset.model = item.model
  window.product = item

  const fam = find('#family')
  if (fam) fam.textContent = item.competition || item.category
  find('#mainTitle').textContent = item.shortTitle || item.title
  find('h1 em').textContent = item.level
  find('#sku').textContent = item.code
  find('#features').textContent = item.tagline || item.highlights

  find('#fulltitle').textContent = title
  find('#cat').textContent = item.category
  find('#overview').textContent = item.summary
  const specSku = find('#spec-sku')
  if (specSku) specSku.textContent = item.code
  const specCover = find('#spec-cover')
  if (specCover) {
    specCover.src = item.cover
    specCover.alt = title
  }

  function add(parent, tag, value, cls) {
    const child = document.createElement(tag)
    if (cls) child.className = cls
    if (value !== undefined && value !== '') child.textContent = value
    parent.append(child)
    return child
  }

  // Quick Spec Telemetry Cards on Hero
  const quickBox = find('#quick-specs')
  if (quickBox) {
    const quickItems = item.quickSpecs || [
      ['บอร์ดควบคุม', item.highlights?.replace(/^ใช้บอร์ด\s*/, '') || 'PT ATOM VX'],
      ['ขับเคลื่อน', '4× 16GA · 1,000 RPM'],
      ['ระบบเซนเซอร์', `${(item.tour || []).length} จุดหลัก + RGB`],
      ['พลังงาน', 'Li-Po 2S · 1,500 mAh']
    ]
    for (const [k, v] of quickItems) {
      const card = add(quickBox, 'div', '', 'qs-item')
      add(card, 'small', k)
      add(card, 'b', v)
    }
  }

  // Structured Spec Cards
  const specList = find('#spec-list') || find('dl')
  for (const [k, v] of item.specs) {
    const card = add(specList, 'div', '', 'spec-card')
    add(card, 'dt', k)
    add(card, 'dd', v)
  }

  // Grouped Bill of Materials
  const bomGroups = find('#bom-groups')
  let count = 0
  for (const [group, parts] of item.groups) {
    const box = add(bomGroups, 'div', '', 'bom-group')
    const head = add(box, 'div', '', 'bom-group-head')
    add(head, 'h3', group)
    add(head, 'small', `${parts.length} รายการ`)
    const list = add(box, 'ul', '')
    for (const [name, qty] of parts) {
      const li = add(list, 'li', '')
      add(li, 'span', name)
      add(li, 'b', qty)
      count++
    }
  }
  const bomTitle = find('#bom-title')
  const bomBadge = find('#bom-badge')
  if (bomTitle) bomTitle.textContent = 'อุปกรณ์ภายในชุดทั้งหมด'
  if (bomBadge) bomBadge.textContent = `${count} รายการ`

  // Model Catalog Drawer
  const list = find('#models')
  for (const group of new Set(catalog.map(p => p.category))) {
    add(list, 'h3', group)
    for (const p of catalog.filter(p => p.category === group)) {
      const link = add(list, 'a', '')
      link.href = '?model=' + encodeURIComponent(p.code)
      if (p === item) link.setAttribute('aria-current', 'page')
      const img = add(link, 'img', '')
      img.alt = p.title
      img.src = p.cover
      const info = add(link, 'div', '', 'model-info')
      const top = add(info, 'div', '', 'model-top')
      add(top, 'strong', p.code)
      if (p === item) add(top, 'span', 'กำลังแสดง', 'cur-pill')
      add(info, 'span', `${p.title} ${p.level}`, 'model-name')
      if (p.highlights) add(info, 'span', p.highlights, 'model-sub')
    }
  }

  // Drawer Open / Backdrop Close
  for (const button of document.querySelectorAll('[data-panel]')) {
    const panel = find('#' + button.dataset.panel)
    button.onclick = () => {
      panel.showModal()
      panel.scrollTop = 0
    }
    panel.querySelector('.close-btn').onclick = () => panel.close()
    panel.onclick = e => {
      if (e.target === panel && e.target.getBoundingClientRect().left > e.clientX) {
        panel.close()
      }
    }
  }
})()
