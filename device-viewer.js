/* Independent iPhone 3D previews. Original geometry is credited per file; displayed finishes may be adapted. */
(function () {
'use strict';
const license = 'https://creativecommons.org/licenses/by/4.0/';
const assets = {
  "17pro": {
    "url": "https://raw.githubusercontent.com/quentin-pla/phone-mockup-studio/9908f2c321787779b6e028cba1ab67cd29a6a6dd/source/iphone_17_pro.glb",
    "author": "Ranguel",
    "source": "https://sketchfab.com/3d-models/iphone-17-pro-4541aa8a28324b33a2baaf81d263aaec",
    "changes": null,
    "orientation": "0deg 180deg 0deg",
    "finishes": {
      "Deep Blue": {
        "Anodized_aluminum": "#333e58",
        "Plastic_antena": "#34445f",
        "Frosted_glass": "#364258",
        "Glass_tint": "#2c3850"
      },
      "Cosmic Orange": {
        "Anodized_aluminum": "#ec6a33",
        "Plastic_antena": "#cf592c",
        "Frosted_glass": "#e77448",
        "Glass_tint": "#bd4f2c"
      },
      "Silver": {}
    }
  },
  "17promax": {
    "url": "https://raw.githubusercontent.com/quentin-pla/phone-mockup-studio/9908f2c321787779b6e028cba1ab67cd29a6a6dd/source/iphone_17_pro_max.glb",
    "author": "MajdyModels (MG990)",
    "source": "https://sketchfab.com/3d-models/iphone-17-pro-max-87fc1df741384124a8ce0226d2b2058d",
    "changes": "GLB optimized upstream",
    "orientation": "0deg 90deg 0deg",
    "finishes": {
      "Deep Blue": {
        "basecolor.001": "#34415b",
        "metalframe.002": "#26334b",
        "Material.005": "#38465e",
        "backpanel.001": "#39435b",
        "logo_face": "#303b53"
      },
      "Cosmic Orange": {},
      "Silver": {
        "basecolor.001": "#d6d7d9",
        "metalframe.002": "#bcbfc3",
        "Material.005": "#e8e9ea",
        "backpanel.001": "#e5e6e8",
        "logo_face": "#bdc1c5"
      }
    }
  },
  "13promax": {
    "url": "https://sceneview.github.io/models/platforms/iphone_13_pro_max.glb",
    "author": "DatSketch",
    "source": "https://sketchfab.com/3d-models/apple-iphone-13-pro-max-4328dea00e47497dbeac73c556121bc9",
    "changes": "GLB processed upstream by SceneView",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Sierra Blue": {},
      "Graphite": {
        "Frame": "#515455",
        "Frame2": "#3d4040",
        "Antenna": "#3d4040",
        "Body": "#555658",
        "Logo": "#3c4142",
        "Camera_Frame.001": "#515455",
        "Camera_Frame": "#3d4040"
      },
      "Gold": {
        "Frame": "#d9c39c",
        "Frame2": "#b79d77",
        "Antenna": "#b79d77",
        "Body": "#e3d1b9",
        "Logo": "#aa916f",
        "Camera_Frame.001": "#d9c39c",
        "Camera_Frame": "#b79d77"
      },
      "Silver": {
        "Frame": "#d9dadd",
        "Frame2": "#bfc1c5",
        "Antenna": "#bfc1c5",
        "Body": "#e9e9e9",
        "Logo": "#a8a9ad",
        "Camera_Frame.001": "#d9dadd",
        "Camera_Frame": "#bfc1c5"
      },
      "Alpine Green": {
        "Frame": "#566157",
        "Frame2": "#3f4940",
        "Antenna": "#3f4940",
        "Body": "#606d5b",
        "Logo": "#46554a",
        "Camera_Frame.001": "#566157",
        "Camera_Frame": "#3f4940"
      }
    }
  },
  "15promax": {
    "url": "https://raw.githubusercontent.com/quentin-pla/phone-mockup-studio/9908f2c321787779b6e028cba1ab67cd29a6a6dd/source/apple_iphone_15_pro_max_black%282%29.glb",
    "author": "polyman (Polyman_3D)",
    "source": "https://sketchfab.com/3d-models/apple-iphone-15-pro-max-black-df17520841214c1792fb8a44c6783ee7",
    "changes": null,
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Black Titanium": {}
    }
  },
  "14promax": {
    "url": "assets/iphone-3d/iphone-14-pro-max.glb",
    "author": "akshatmittal",
    "source": "https://sketchfab.com/3d-models/iphone-14-pro-max-95f11f5a06604c8b9fd44046ae52a9cc",
    "orientation": "0deg 0deg 0deg",
    "changes": "Converted to GLB and optimized for the web",
    "finishes": {
      "Deep Purple": {}
    }
  },
  "16plus": {
    "url": "assets/iphone-3d/iphone-16-plus.glb",
    "author": "WhatIsLove",
    "source": "https://sketchfab.com/3d-models/iphone-16-plus-c1719ed762a7412d933f3ddef0ce2929",
    "orientation": "0deg 0deg 0deg",
    "changes": "Converted to GLB and optimized for the web",
    "finishes": {
      "Teal": {}
    }
  },
  "16promax": {
    "url": "assets/iphone-3d/iphone-16-pro-max.glb",
    "author": "MajdyModels (MG990)",
    "source": "https://sketchfab.com/3d-models/iphone-16-pro-max-41a071ae12794b668502f58d1e0fd1a3",
    "orientation": "0deg 90deg 0deg",
    "changes": "Converted to GLB and optimized for the web",
    "finishes": {
      "Desert Titanium": {},
      "Black Titanium": {
        "basecolor_001": "#414141",
        "metalframe_002": "#303030",
        "apple_logo_001": "#383838"
      },
      "White Titanium": {
        "basecolor_001": "#e4e5e4",
        "metalframe_002": "#bfc2c5",
        "apple_logo_001": "#c9ccce"
      },
      "Natural Titanium": {
        "basecolor_001": "#a4a099",
        "metalframe_002": "#858078",
        "apple_logo_001": "#969087"
      }
    }
  },
  "air": {
    "url": "assets/iphone-3d/iphone-air.glb",
    "author": "Ranguel",
    "source": "https://sketchfab.com/3d-models/iphone-air-055022b853aa4c6cb25cc6979178e719",
    "orientation": "0deg 90deg 0deg",
    "changes": "Converted to GLB and optimized for the web",
    "finishes": {
      "Sky Blue": {},
      "Space Black": {
        "Metal_Body": "#302e32",
        "Frosted_Glass": "#403e42",
        "Frosted_Glass_Tint": "#38363a",
        "Glass_Plateau": "#2e2b30",
        "Metal_Logo": "#37353a",
        "Plastic_Antena": "#37353a",
        "Metal_Camera_Frame": "#303035"
      },
      "Cloud White": {
        "Metal_Body": "#d9dbdc",
        "Frosted_Glass": "#f0f0ee",
        "Frosted_Glass_Tint": "#e4e5e4",
        "Glass_Plateau": "#ededeb",
        "Metal_Logo": "#c5c7c9",
        "Plastic_Antena": "#d9d9d7",
        "Metal_Camera_Frame": "#b8bbbe"
      },
      "Light Gold": {
        "Metal_Body": "#d2c1a1",
        "Frosted_Glass": "#ece4cf",
        "Frosted_Glass_Tint": "#e6d5b4",
        "Glass_Plateau": "#e7ddc5",
        "Metal_Logo": "#c8b699",
        "Plastic_Antena": "#cbbba1",
        "Metal_Camera_Frame": "#bdb294"
      }
    }
  }
};
const states = new WeakMap();
let library;
function loadLibrary() {
  if (customElements.get('model-viewer')) return Promise.resolve();
  return library || (library = import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js')
    .then(() => customElements.whenDefined('model-viewer'))
    .catch(error => { library = null; throw error; }));
}
function getChoice(model, category, finish) {
  const asset = category === 'iphone' && Object.hasOwn(assets, model.id) ? assets[model.id] : null;
  return asset && Object.hasOwn(asset.finishes, finish) ? { asset, materials: asset.finishes[finish] } : null;
}
function applyFinish(viewer, paint) {
  // First resolve all names. If the file changes upstream, never show its wrong stock colour.
  const entries = Object.entries(paint).map(([name, color]) => {
    const pbr = viewer.model?.materials.find(material => material.name === name)?.pbrMetallicRoughness;
    if (!pbr || typeof pbr.setBaseColorFactor !== 'function') throw Error('Finish material unavailable: ' + name);
    return [pbr, color];
  });
  entries.forEach(([pbr, color]) => pbr.setBaseColorFactor(color));
}
function attributionLink(url, label) {
  const a = document.createElement('a');
  a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener noreferrer';
  return a;
}
function update(model, category, finish, photo = document.getElementById('selectedProductImage')) {
  if (!photo) return;
  const host = photo.parentElement, device = category + '/' + model.id, key = device + '/' + finish;
  const prior = states.get(host);
  if (prior?.key === key && prior.photo === photo) return;
  if (prior?.timer) clearTimeout(prior.timer);
  const choice = getChoice(model, category, finish);
  const state = { key, photo, device, wants3D: Boolean(choice && prior?.device === device && prior.wants3D), viewer: null };
  states.set(host, state);
  host.classList.add('at-view-host');
  host.classList.remove('at-show-3d');
  host.querySelectorAll('model-viewer,.at-view-status,.at-view-reset,.at-view-toggle').forEach(node => node.remove());
  const status = document.createElement('div');
  status.className = 'at-view-status'; status.setAttribute('aria-live','polite'); host.append(status);
  if (!choice) {
    status.textContent = category === 'iphone' ? 'Product photo · no 3D for this finish' : 'Product photo';
    return;
  }
  const { asset, materials } = choice;
  const adapted = Object.keys(materials).length !== 0;
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'at-view-toggle'; toggle.setAttribute('aria-pressed','false');
  toggle.textContent = '3D view'; host.append(toggle); status.textContent = finish + ' product photo';
  function show() {
    host.classList.add('at-show-3d');
    toggle.disabled = false; toggle.textContent = 'Photo'; toggle.setAttribute('aria-pressed','true');
    status.replaceChildren(document.createTextNode(finish + (adapted ? ' · adapted finish · ' : ' · ')),
      attributionLink(asset.source, asset.author), document.createTextNode(' · '), attributionLink(license, 'CC BY 4.0'));
    if (asset.changes) status.title = asset.changes + (adapted ? '; finish colours adapted by AppleTrade.ae' : '');
    else status.title = adapted ? 'Finish colours adapted by AppleTrade.ae' : '';
  }
  function loadView() {
    state.wants3D = true; toggle.disabled = true; status.textContent = 'Loading ' + finish + ' 3D preview…'; status.title = '';
    loadLibrary().then(() => {
      if (states.get(host) !== state) return;
      const view = document.createElement('model-viewer');
      view.setAttribute('camera-controls',''); view.setAttribute('touch-action','pan-y');
      view.setAttribute('interaction-prompt','none'); view.setAttribute('loading','eager');
      view.setAttribute('orientation', asset.orientation); view.setAttribute('camera-orbit','35deg 75deg auto');
      view.setAttribute('alt', model.name + ' in ' + finish + ', independent 3D preview');
      function fail() {
        clearTimeout(state.timer);
        if (states.get(host) !== state) return;
        view.remove(); state.viewer = null; state.wants3D = false; host.classList.remove('at-show-3d');
        toggle.disabled = false; toggle.textContent = 'Retry 3D'; toggle.setAttribute('aria-pressed','false');
        status.textContent = '3D unavailable · ' + finish + ' product photo';
      }
      view.addEventListener('error', fail, { once:true });
      view.addEventListener('load', () => {
        clearTimeout(state.timer);
        if (states.get(host) !== state || !view.isConnected) return;
        try { applyFinish(view, materials); } catch (_) { fail(); return; }
        state.viewer = view;
        show();
      }, { once:true });
      host.append(view); state.timer = setTimeout(fail, 45000); view.src = asset.url;
    }).catch(() => {
      if (states.get(host) !== state) return;
      state.wants3D = false; toggle.disabled = false; toggle.textContent = 'Retry 3D';
      status.textContent = '3D unavailable · ' + finish + ' product photo';
    });
  }
  toggle.addEventListener('click', () => {
    if (host.classList.contains('at-show-3d')) {
      state.wants3D = false; host.classList.remove('at-show-3d'); toggle.textContent = '3D view';
      toggle.setAttribute('aria-pressed','false'); status.textContent = finish + ' product photo'; status.title = '';
    } else if (state.viewer) {
      state.wants3D = true; show();
    } else loadView();
  });
  if (state.wants3D) loadView();
}
window.ATViewer = { update, hasFinish: (model, category, finish) => Boolean(getChoice(model, category, finish)) };
}());
