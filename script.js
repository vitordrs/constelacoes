// Galeria local: as imagens são exibidas no navegador e não são enviadas a um servidor.
const input = document.getElementById('mapFiles');
const gallery = document.getElementById('mapGallery');
const emptyState = document.getElementById('emptyState');
let nextId = 0;

input.addEventListener('change', () => {
  const files = [...input.files].filter(file => file.type.startsWith('image/'));
  if (files.length) emptyState?.remove();
  files.forEach(file => {
    const url = URL.createObjectURL(file);
    const id = ++nextId;
    const card = document.createElement('article');
    card.className = 'map-card';
    card.dataset.id = id;
    const image = document.createElement('img');
    image.src = url;
    image.alt = `Mapa celeste ${file.name}`;
    const details = document.createElement('div');
    details.className = 'map-details';
    const name = document.createElement('input');
    name.className = 'map-title';
    name.type = 'text';
    name.value = file.name.replace(/\.[^.]+$/, '');
    name.setAttribute('aria-label', 'Título desta data');
    name.placeholder = 'Título ou ocasião';
    const meta = document.createElement('input');
    meta.className = 'map-meta';
    meta.type = 'text';
    meta.placeholder = 'Data · horário · cidade';
    meta.setAttribute('aria-label', 'Data, horário e cidade');
    const remove = document.createElement('button');
    remove.className = 'remove-map';
    remove.type = 'button';
    remove.textContent = 'Remover imagem';
    remove.addEventListener('click', () => {
      URL.revokeObjectURL(url);
      card.remove();
      if (!gallery.querySelector('.map-card')) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.textContent = 'Ainda não há mapas adicionados. Quando você enviar as imagens, elas aparecerão nesta área.';
        gallery.append(empty);
      }
    });
    details.append(name, meta, remove);
    card.append(image, details);
    gallery.append(card);
  });
  input.value = '';
});
