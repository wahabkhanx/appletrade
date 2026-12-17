/* Independent iPhone 3D previews. Original geometry is credited per file; displayed finishes may be adapted. */
(function () {
'use strict';
const license = 'https://creativecommons.org/licenses/by/4.0/';
const assets = {
  "11": {
    "url": "assets/iphone-3d/iphone-11.glb",
    "author": "atomle",
    "source": "https://sketchfab.com/3d-models/iphone-11-558b8e99bbd4483b9bb2182d8dc72de2",
    "orientation": "0deg 0deg 0deg",
    "changes": "Optimized for web",
    "finishes": {
      "Purple": {},
      "Black": {
        "rjZBcwgXmeNssMr": "#27272b",
        "daWPeTsFgjqatVY": "#242428",
        "lAnurazBaSrgctP": "#39393d",
        "cpCRQJEjwskJfrh": "#39393d",
        "XQgLyqgSmnudXQJ": "#27272b",
        "zxfwxKHwauVfXRZ": [
          0.0202885630566524,
          0.0202885630566524,
          0.024157632448504756,
          0.4
        ],
        "iqBhVDhZFwZMJQW": [
          0.0202885630566524,
          0.0202885630566524,
          0.024157632448504756,
          0.4
        ],
        "HeITATdTtCnXcQK": "#696b70"
      },
      "Green": {
        "rjZBcwgXmeNssMr": "#c8ded2",
        "daWPeTsFgjqatVY": "#b1ccbd",
        "lAnurazBaSrgctP": "#b9d3c5",
        "cpCRQJEjwskJfrh": "#b9d3c5",
        "XQgLyqgSmnudXQJ": "#c8ded2",
        "zxfwxKHwauVfXRZ": [
          0.5775804404296506,
          0.7304607400903537,
          0.6444796819705821,
          0.4
        ],
        "iqBhVDhZFwZMJQW": [
          0.5775804404296506,
          0.7304607400903537,
          0.6444796819705821,
          0.4
        ],
        "HeITATdTtCnXcQK": "#769b87"
      },
      "Yellow": {
        "rjZBcwgXmeNssMr": "#f9e275",
        "daWPeTsFgjqatVY": "#e2c656",
        "lAnurazBaSrgctP": "#f7df6e",
        "cpCRQJEjwskJfrh": "#f7df6e",
        "XQgLyqgSmnudXQJ": "#f9e275",
        "zxfwxKHwauVfXRZ": [
          0.9473065367331999,
          0.7605245046752924,
          0.17788841598362912,
          0.4
        ],
        "iqBhVDhZFwZMJQW": [
          0.9473065367331999,
          0.7605245046752924,
          0.17788841598362912,
          0.4
        ],
        "HeITATdTtCnXcQK": "#b99e3f"
      },
      "Product Red": {
        "rjZBcwgXmeNssMr": "#c82338",
        "daWPeTsFgjqatVY": "#a91e34",
        "lAnurazBaSrgctP": "#ca2d43",
        "cpCRQJEjwskJfrh": "#ca2d43",
        "XQgLyqgSmnudXQJ": "#c82338",
        "zxfwxKHwauVfXRZ": [
          0.5775804404296506,
          0.016807375752887384,
          0.03954623527673284,
          0.4
        ],
        "iqBhVDhZFwZMJQW": [
          0.5775804404296506,
          0.016807375752887384,
          0.03954623527673284,
          0.4
        ],
        "HeITATdTtCnXcQK": "#82182b"
      },
      "White": {
        "rjZBcwgXmeNssMr": "#eeedeb",
        "daWPeTsFgjqatVY": "#cacbc9",
        "lAnurazBaSrgctP": "#eeedeb",
        "cpCRQJEjwskJfrh": "#eeedeb",
        "XQgLyqgSmnudXQJ": "#eeedeb",
        "zxfwxKHwauVfXRZ": [
          0.8549926081242338,
          0.846873231509858,
          0.8307698767746546,
          0.4
        ],
        "iqBhVDhZFwZMJQW": [
          0.8549926081242338,
          0.846873231509858,
          0.8307698767746546,
          0.4
        ],
        "HeITATdTtCnXcQK": "#8f9396"
      }
    }
  },
  "12": {
    "url": "assets/iphone-3d/iphone-12.glb",
    "author": "Peter_D",
    "source": "https://sketchfab.com/3d-models/iphone-12-7a25ef49798d4ebb91e2177ee8e65f2d",
    "orientation": "0deg 0deg 0deg",
    "changes": "Author’s original finish materials remapped to one geometry and optimized for web",
    "nativeVariants": [
      "Purple",
      "Product Red",
      "Green",
      "Black",
      "White"
    ],
    "finishes": {
      "Black": {},
      "White": {},
      "Product Red": {},
      "Green": {},
      "Blue": {},
      "Purple": {}
    }
  },
  "13": {
    "url": "assets/iphone-3d/iphone-13.glb",
    "author": "kirigami318",
    "source": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "orientation": "0deg 0deg 0deg",
    "changes": "Optimized for web",
    "finishes": {
      "Starlight": {},
      "Midnight": {
        "side_metal_ip": "#22262d",
        "white_mark": "#22262d",
        "body_utama_ip": "#282e38",
        "back_metal_ip": "#2f3642",
        "metallic_ip_logo": "#22262d"
      },
      "Blue": {
        "side_metal_ip": "#3b677e",
        "white_mark": "#3b677e",
        "body_utama_ip": "#48768f",
        "back_metal_ip": "#5d8ca4",
        "metallic_ip_logo": "#3b677e"
      },
      "Pink": {
        "side_metal_ip": "#caa7a6",
        "white_mark": "#caa7a6",
        "body_utama_ip": "#f0d2cf",
        "back_metal_ip": "#efcac7",
        "metallic_ip_logo": "#caa7a6"
      },
      "Product Red": {
        "side_metal_ip": "#9f1827",
        "white_mark": "#9f1827",
        "body_utama_ip": "#bf2336",
        "back_metal_ip": "#ce303c",
        "metallic_ip_logo": "#9f1827"
      },
      "Green": {
        "side_metal_ip": "#3c503a",
        "white_mark": "#3c503a",
        "body_utama_ip": "#526748",
        "back_metal_ip": "#596f51",
        "metallic_ip_logo": "#3c503a"
      }
    }
  },
  "14": {
    "url": "assets/iphone-3d/14-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Midnight": {
        "Case rails": "#222a36",
        "Rear glass": "#292f3b",
        "Camera surround": "#252d39",
        "Lens outer trim": "#374559",
        "Rear device mark": "#39424f"
      },
      "Purple": {
        "Case rails": "#d4c6dd",
        "Rear glass": "#e6dbea",
        "Camera surround": "#d9cbe2",
        "Lens outer trim": "#c6b8d0",
        "Rear device mark": "#a394b1"
      },
      "Starlight": {
        "Case rails": "#e6dfcf",
        "Rear glass": "#f8f1e6",
        "Camera surround": "#f1e9dd",
        "Lens outer trim": "#dfd6c8",
        "Rear device mark": "#b7ae9f"
      },
      "Product Red": {
        "Case rails": "#a90423",
        "Rear glass": "#d91933",
        "Camera surround": "#c5102a",
        "Lens outer trim": "#ae051f",
        "Rear device mark": "#96101e"
      },
      "Blue": {
        "Case rails": "#98afc6",
        "Rear glass": "#b7c8dc",
        "Camera surround": "#a8bdd3",
        "Lens outer trim": "#8aabc5",
        "Rear device mark": "#758fae"
      },
      "Yellow": {
        "Case rails": "#f5d46c",
        "Rear glass": "#fae399",
        "Camera surround": "#f7de86",
        "Lens outer trim": "#e7c158",
        "Rear device mark": "#c9a44e"
      }
    }
  },
  "15": {
    "url": "assets/iphone-3d/15-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "Case rails": "#292d30",
        "Rear glass": "#3a3d40",
        "Camera surround": "#35383a",
        "Lens outer trim": "#2a2d31",
        "Rear device mark": "#444a4d"
      },
      "Green": {
        "Case rails": "#c3d9c6",
        "Rear glass": "#d9e9d7",
        "Camera surround": "#d0e3ce",
        "Lens outer trim": "#bccfb9",
        "Rear device mark": "#98b7a5"
      },
      "Yellow": {
        "Case rails": "#eadca4",
        "Rear glass": "#f5ebbf",
        "Camera surround": "#f2e6b4",
        "Lens outer trim": "#e2d294",
        "Rear device mark": "#bbae7f"
      },
      "Pink": {
        "Case rails": "#e7bac6",
        "Rear glass": "#f7dce3",
        "Camera surround": "#f1d2dc",
        "Lens outer trim": "#e5b6c4",
        "Rear device mark": "#bd9ca9"
      },
      "Blue": {
        "Case rails": "#b5cbd6",
        "Rear glass": "#d3e4ec",
        "Camera surround": "#c7dce7",
        "Lens outer trim": "#b3ccd8",
        "Rear device mark": "#91aebc"
      }
    }
  },
  "16": {
    "url": "assets/iphone-3d/16-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "Case rails": "#27282a",
        "Rear glass": "#343638",
        "Camera surround": "#2b2d31",
        "Lens outer trim": "#292b2f",
        "Rear device mark": "#424448"
      },
      "White": {
        "Case rails": "#d5d7d9",
        "Rear glass": "#f4f3ef",
        "Camera surround": "#e8e7e2",
        "Lens outer trim": "#d6dada",
        "Rear device mark": "#b4b8bd"
      },
      "Pink": {
        "Case rails": "#d4729c",
        "Rear glass": "#ea9fb9",
        "Camera surround": "#e083a8",
        "Lens outer trim": "#c7638c",
        "Rear device mark": "#b57a92"
      },
      "Teal": {
        "Case rails": "#54878a",
        "Rear glass": "#80afb0",
        "Camera surround": "#699e9f",
        "Lens outer trim": "#4c8285",
        "Rear device mark": "#4d8080"
      },
      "Ultramarine": {
        "Case rails": "#5364b3",
        "Rear glass": "#7c8bd9",
        "Camera surround": "#6878d4",
        "Lens outer trim": "#485aa3",
        "Rear device mark": "#465aa5"
      }
    }
  },
  "17": {
    "url": "assets/iphone-3d/17-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "Case rails": "#2d2d2f",
        "Rear glass": "#38383b",
        "Camera surround": "#303035",
        "Lens outer trim": "#262629",
        "Rear device mark": "#494950"
      },
      "White": {
        "Case rails": "#e0e0e0",
        "Rear glass": "#f2f1f0",
        "Camera surround": "#e8e8e8",
        "Lens outer trim": "#d4d4d6",
        "Rear device mark": "#adadaf"
      },
      "Mist Blue": {
        "Case rails": "#adc0d4",
        "Rear glass": "#cbd9e6",
        "Camera surround": "#b8cde3",
        "Lens outer trim": "#a5bacf",
        "Rear device mark": "#899fb6"
      },
      "Sage": {
        "Case rails": "#a6b7a0",
        "Rear glass": "#c1ccba",
        "Camera surround": "#b4c3aa",
        "Lens outer trim": "#a0b095",
        "Rear device mark": "#8b9f82"
      },
      "Lavender": {
        "Case rails": "#b5aecb",
        "Rear glass": "#d0c9df",
        "Camera surround": "#c3bad9",
        "Lens outer trim": "#b1a9c9",
        "Rear device mark": "#9b90b7"
      }
    }
  },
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
      "Black Titanium": {},
      "White Titanium": {
        "yhcAXNGcJWCqtIS": "#e3e0da",
        "oZRkkORNzkufnGD": "#e3e0da",
        "eShKpuMNVJTRrgg": {
          "color": "#b9b8b5",
          "dropColorTexture": true
        },
        "PpwUTnTFZJXxCoE": {
          "color": "#b9b8b5",
          "dropColorTexture": true
        },
        "kUhjpatHUvkBwfM": {
          "color": "#b9b8b5",
          "dropColorTexture": true
        },
        "eHgELfGhsUorIYR": "#b9b8b5",
        "dxCVrUCvYhjVxqy": "#b9b8b5",
        "mvjnAONQuIshyfX": "#b9b8b5",
        "dwrMminMXjXXeek": "#c2bfb8"
      },
      "Blue Titanium": {
        "yhcAXNGcJWCqtIS": "#404857",
        "oZRkkORNzkufnGD": "#404857",
        "eShKpuMNVJTRrgg": {
          "color": "#353c47",
          "dropColorTexture": true
        },
        "PpwUTnTFZJXxCoE": {
          "color": "#353c47",
          "dropColorTexture": true
        },
        "kUhjpatHUvkBwfM": {
          "color": "#353c47",
          "dropColorTexture": true
        },
        "eHgELfGhsUorIYR": "#353c47",
        "dxCVrUCvYhjVxqy": "#353c47",
        "mvjnAONQuIshyfX": "#353c47",
        "dwrMminMXjXXeek": "#303846"
      },
      "Natural Titanium": {
        "yhcAXNGcJWCqtIS": "#a9a39a",
        "oZRkkORNzkufnGD": "#a9a39a",
        "eShKpuMNVJTRrgg": {
          "color": "#8c857d",
          "dropColorTexture": true
        },
        "PpwUTnTFZJXxCoE": {
          "color": "#8c857d",
          "dropColorTexture": true
        },
        "kUhjpatHUvkBwfM": {
          "color": "#8c857d",
          "dropColorTexture": true
        },
        "eHgELfGhsUorIYR": "#8c857d",
        "dxCVrUCvYhjVxqy": "#8c857d",
        "mvjnAONQuIshyfX": "#8c857d",
        "dwrMminMXjXXeek": "#827c75"
      }
    }
  },
  "14promax": {
    "url": "assets/iphone-3d/iphone-14-pro-max.glb",
    "author": "akshatmittal",
    "source": "https://sketchfab.com/3d-models/iphone-14-pro-max-95f11f5a06604c8b9fd44046ae52a9cc",
    "orientation": "0deg 0deg 0deg",
    "changes": "Converted to GLB and optimized for the web",
    "finishes": {
      "Deep Purple": {},
      "Space Black": {
        "LJBezuBxKRoHnAp": {
          "color": "#313136",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "rNCplyWedyfORFh": {
          "color": "#313136",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "WqbAhnIPgrrhfXS": {
          "color": "#313136",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "IBtgGxCVyZhjKZM": {
          "color": "#313136",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "LtesZnUOMbBEAoi": {
          "color": "#313136",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "xHgtbqndQshkTKG": {
          "color": "#313136",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "jFPFAvCbiqflbQV": {
          "color": "#3e3e43",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "KxzouvBYEgdZhMo": {
          "color": "#212125",
          "emissive": [
            0,
            0,
            0
          ]
        }
      },
      "Silver": {
        "LJBezuBxKRoHnAp": {
          "color": "#c4c7ce",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "rNCplyWedyfORFh": {
          "color": "#c4c7ce",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "WqbAhnIPgrrhfXS": {
          "color": "#c4c7ce",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "IBtgGxCVyZhjKZM": {
          "color": "#c4c7ce",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "LtesZnUOMbBEAoi": {
          "color": "#c4c7ce",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "xHgtbqndQshkTKG": {
          "color": "#c4c7ce",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "jFPFAvCbiqflbQV": {
          "color": "#e6e6e5",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "KxzouvBYEgdZhMo": {
          "color": "#9c9ea4",
          "emissive": [
            0,
            0,
            0
          ]
        }
      },
      "Gold": {
        "LJBezuBxKRoHnAp": {
          "color": "#c6ac7d",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "rNCplyWedyfORFh": {
          "color": "#c6ac7d",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "WqbAhnIPgrrhfXS": {
          "color": "#c6ac7d",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "IBtgGxCVyZhjKZM": {
          "color": "#c6ac7d",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "LtesZnUOMbBEAoi": {
          "color": "#c6ac7d",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "xHgtbqndQshkTKG": {
          "color": "#c6ac7d",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "jFPFAvCbiqflbQV": {
          "color": "#e5d3ae",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "KxzouvBYEgdZhMo": {
          "color": "#a68753",
          "emissive": [
            0,
            0,
            0
          ]
        }
      }
    }
  },
  "16plus": {
    "url": "assets/iphone-3d/iphone-16-plus.glb",
    "author": "WhatIsLove",
    "source": "https://sketchfab.com/3d-models/iphone-16-plus-c1719ed762a7412d933f3ddef0ce2929",
    "orientation": "0deg 0deg 0deg",
    "changes": "Converted to GLB and optimized for the web",
    "finishes": {
      "Teal": {},
      "Black": {
        "Back_Cover": {
          "color": "#343438",
          "dropColorTexture": true
        },
        "Rim_Buttons": {
          "color": "#24242a",
          "dropColorTexture": true
        },
        "Antenna": {
          "color": "#46464a",
          "dropColorTexture": true
        },
        "Glass_Camera_Logo": "#46464a"
      },
      "White": {
        "Back_Cover": {
          "color": "#f1f0ed",
          "dropColorTexture": true
        },
        "Rim_Buttons": {
          "color": "#d5d6d8",
          "dropColorTexture": true
        },
        "Antenna": {
          "color": "#c3c6ca",
          "dropColorTexture": true
        },
        "Glass_Camera_Logo": "#c3c6ca"
      },
      "Pink": {
        "Back_Cover": {
          "color": "#eaa3be",
          "dropColorTexture": true
        },
        "Rim_Buttons": {
          "color": "#cc7797",
          "dropColorTexture": true
        },
        "Antenna": {
          "color": "#d085a1",
          "dropColorTexture": true
        },
        "Glass_Camera_Logo": "#d085a1"
      },
      "Ultramarine": {
        "Back_Cover": {
          "color": "#7f89c8",
          "dropColorTexture": true
        },
        "Rim_Buttons": {
          "color": "#616eac",
          "dropColorTexture": true
        },
        "Antenna": {
          "color": "#5765aa",
          "dropColorTexture": true
        },
        "Glass_Camera_Logo": "#5765aa"
      }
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
  },
  "12pro": {
    "url": "assets/iphone-3d/iphone-12-pro.glb",
    "author": "DatSketch",
    "source": "https://sketchfab.com/3d-models/iphone-12-pro-05dfc991665e45c68c8b7062136c0c6e",
    "orientation": "0deg 0deg 0deg",
    "changes": "Optimized for web",
    "finishes": {
      "Pacific Blue": {},
      "Graphite": {
        "BodyFrame": "#4e4e50",
        "Body": "#5b5b5c",
        "Antenna": "#4e4e50",
        "PacificBlue": "#515055",
        "Flash2": "#515055",
        "Logo": "#4e4e50"
      },
      "Silver": {
        "BodyFrame": "#c5c7c6",
        "Body": "#deddd8",
        "Antenna": "#c5c7c6",
        "PacificBlue": "#d9dadb",
        "Flash2": "#d9dadb",
        "Logo": "#c5c7c6"
      },
      "Gold": {
        "BodyFrame": "#bead90",
        "Body": "#e6d7bb",
        "Antenna": "#bead90",
        "PacificBlue": "#dabf92",
        "Flash2": "#dabf92",
        "Logo": "#bead90"
      }
    }
  },
  "11pro": {
    "url": "assets/iphone-3d/iphone-11-pro.glb",
    "author": "atomle",
    "source": "https://sketchfab.com/3d-models/iphone-11-pro-c049b6a929654d8dab3a2d896792382f",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Midnight Green": {},
      "Space Gray": {
        "opsWxvtxhhdArPR": [
          0.08021982031446832,
          0.08021982031446832,
          0.08437621154414882,
          0.501
        ],
        "aTYmtOUXwRorUjr": "#3e4044",
        "DqeuHrUxVrfdViw": "#505052",
        "qGrRHDsViNqBlfT": "#393b3d",
        "fALzAKkuWIJVCNd": "#505052",
        "JiDFHXedfjcGxHh": "#3e4044",
        "RABYYPBuJvjycAr": "#3e4044"
      },
      "Silver": {
        "opsWxvtxhhdArPR": [
          0.7529422167760779,
          0.7605245046752924,
          0.7529422167760779,
          0.501
        ],
        "aTYmtOUXwRorUjr": "#c5c7c7",
        "DqeuHrUxVrfdViw": "#e1e2e1",
        "qGrRHDsViNqBlfT": "#edecea",
        "fALzAKkuWIJVCNd": "#e1e2e1",
        "JiDFHXedfjcGxHh": "#c5c7c7",
        "RABYYPBuJvjycAr": "#c5c7c7"
      },
      "Gold": {
        "opsWxvtxhhdArPR": [
          0.6583748172794485,
          0.4793201831008268,
          0.3467040563550296,
          0.501
        ],
        "aTYmtOUXwRorUjr": "#af9379",
        "DqeuHrUxVrfdViw": "#d4b89f",
        "qGrRHDsViNqBlfT": "#e1c7af",
        "fALzAKkuWIJVCNd": "#d4b89f",
        "JiDFHXedfjcGxHh": "#af9379",
        "RABYYPBuJvjycAr": "#af9379"
      }
    },
    "changes": "Optimized for web"
  },
  "13pro": {
    "url": "assets/iphone-3d/iphone-13-pro.glb",
    "author": "DatSketch",
    "source": "https://sketchfab.com/3d-models/iphone-13-pro-0c34a039d50e42f4b46738ec26929c15",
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
    },
    "changes": "Optimized for web"
  },
  "12promax": {
    "url": "assets/iphone-3d/12promax-detail.glb",
    "author": "Pattjjee",
    "source": "https://sketchfab.com/3d-models/iphone12-pro-max-aeaa332036754dcd8fc276415e9169b6",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Pacific Blue": {
        "Back_iPhone": "#3f6a81",
        "matallic_sides": "#304e62",
        "Material.001": "#4e7a90",
        "material_0": "#304e62"
      },
      "Graphite": {
        "Back_iPhone": "#59595a",
        "matallic_sides": "#3e4043",
        "Material.001": "#515054",
        "material_0": "#3e4043"
      },
      "Silver": {
        "Back_iPhone": "#e3e1de",
        "matallic_sides": "#c3c7c8",
        "Material.001": "#d7d8d8",
        "material_0": "#c3c7c8"
      },
      "Gold": {
        "Back_iPhone": "#e5d3b5",
        "matallic_sides": "#b9a285",
        "Material.001": "#d1b88f",
        "material_0": "#b9a285"
      }
    },
    "changes": "Separated stray duplicate lens, added inactive screen and optimized for web; Recessed charging port and web optimization; corrected enclosure proportions, screen placement and finish mapping"
  },
  "14pro": {
    "url": "assets/iphone-3d/iphone-14-pro.glb",
    "author": "akshatmittal",
    "source": "https://sketchfab.com/3d-models/iphone-14-pro-bfdd9206815a44cfa22b2cb8ca090285",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Deep Purple": {},
      "Space Black": {
        "bZROOPOiLjgxXco": {
          "color": "#45434a",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "rtbEBFMezPcOZMO": {
          "color": "#303035",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "MYwEKINUxjuEFCb": {
          "color": "#303035",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "GvPXONTFSPgDOVX": {
          "color": "#4c4852",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "UkPiTIAEqPRXoFl": {
          "color": "#4c4852",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "BmmElbwDWoAmUem": {
          "color": "#4c4852",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "sNUViKgBYFRkbUv": {
          "color": "#303035",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "zUhwurABMrsnAAI": {
          "color": "#303035",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "UOVFaiWjvRSLOuf": {
          "color": "#77737b",
          "emissive": [
            0,
            0,
            0
          ]
        }
      },
      "Silver": {
        "bZROOPOiLjgxXco": {
          "color": "#e2e0dd",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "rtbEBFMezPcOZMO": {
          "color": "#bfc1c4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "MYwEKINUxjuEFCb": {
          "color": "#bfc1c4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "GvPXONTFSPgDOVX": {
          "color": "#dedfe4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "UkPiTIAEqPRXoFl": {
          "color": "#dedfe4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "BmmElbwDWoAmUem": {
          "color": "#dedfe4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "sNUViKgBYFRkbUv": {
          "color": "#bfc1c4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "zUhwurABMrsnAAI": {
          "color": "#bfc1c4",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "UOVFaiWjvRSLOuf": {
          "color": "#a3a5a8",
          "emissive": [
            0,
            0,
            0
          ]
        }
      },
      "Gold": {
        "bZROOPOiLjgxXco": {
          "color": "#e5d3af",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "rtbEBFMezPcOZMO": {
          "color": "#c3ab7e",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "MYwEKINUxjuEFCb": {
          "color": "#c3ab7e",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "GvPXONTFSPgDOVX": {
          "color": "#dfc996",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "UkPiTIAEqPRXoFl": {
          "color": "#dfc996",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "BmmElbwDWoAmUem": {
          "color": "#dfc996",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "sNUViKgBYFRkbUv": {
          "color": "#c3ab7e",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "zUhwurABMrsnAAI": {
          "color": "#c3ab7e",
          "emissive": [
            0,
            0,
            0
          ]
        },
        "UOVFaiWjvRSLOuf": {
          "color": "#b79d6f",
          "emissive": [
            0,
            0,
            0
          ]
        }
      }
    },
    "changes": "Optimized for web"
  },
  "se3": {
    "url": "assets/iphone-3d/iphone-se-3.glb",
    "author": "SCD PERFORMANCE (3Duamodels)",
    "source": "https://sketchfab.com/3d-models/free-iphone-se-2022-iphone-face-sdc-blacktm-3af0814f9b5a4e38a1564b6bf74f9a58",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Midnight": {},
      "Starlight": {
        "Material.001": "#e0dfd8",
        "AppleTrade outer trim": "#cacac3",
        "Material.014": "#dedcd6"
      },
      "Product Red": {
        "Material.001": "#bd1e31",
        "AppleTrade outer trim": "#aa1e2d",
        "Material.014": "#be2435"
      }
    },
    "changes": "Removed extra rear markings, separated paint from the Home button and optimized for web"
  },
  "11promax": {
    "url": "assets/iphone-3d/iphone-11-pro-max.glb",
    "author": "SCD PERFORMANCE (3Duamodels)",
    "source": "https://sketchfab.com/3d-models/iphone-11-pro-max-free-download-1f6f94e76a5d466fb210f6408de81768",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Space Gray": {
        "Material.011": "#505052",
        "Material.008": "#3e4044",
        "Material.001": "#393b3d",
        "Material.013": "#393b3d"
      },
      "Silver": {
        "Material.011": "#e1e2e1",
        "Material.008": "#c5c7c7",
        "Material.001": "#edecea",
        "Material.013": "#edecea"
      },
      "Gold": {
        "Material.011": "#d4b89f",
        "Material.008": "#af9379",
        "Material.001": "#e1c7af",
        "Material.013": "#e1c7af"
      },
      "Midnight Green": {
        "Material.011": "#667b6d",
        "Material.008": "#405648",
        "Material.001": "#738779",
        "Material.013": "#738779"
      }
    },
    "changes": "Removed non-factory bottom wordmark and optimized for web"
  },
  "12mini": {
    "url": "assets/iphone-3d/iphone-12-mini.glb",
    "author": "Vladyslav Holhanov",
    "source": "https://sketchfab.com/3d-models/iphone-12-mini-9a60722bc2384c27a049834bfb6785a3",
    "orientation": "0deg 0deg 0deg",
    "finishes": {
      "Black": {
        "Mini back glass": "#2d2e32",
        "Mini aluminum rail": "#25262b"
      },
      "White": {
        "Mini back glass": "#edeee9",
        "Mini aluminum rail": "#d0d1cc"
      },
      "Product Red": {
        "Mini back glass": "#d33745",
        "Mini aluminum rail": "#a82435"
      },
      "Green": {
        "Mini back glass": "#d2e3c9",
        "Mini aluminum rail": "#a0ba99"
      },
      "Blue": {
        "Mini back glass": "#45719a",
        "Mini aluminum rail": "#2a5277"
      },
      "Purple": {
        "Mini back glass": "#d7ccef",
        "Mini aluminum rail": "#b5a7cf"
      }
    },
    "changes": "Separated and finished the original geometry, with an inactive display; optimized for web"
  },
  "14plus": {
    "url": "assets/iphone-3d/14plus-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Midnight": {
        "Case rails": "#222a36",
        "Rear glass": "#292f3b",
        "Camera surround": "#252d39",
        "Lens outer trim": "#374559",
        "Rear device mark": "#39424f"
      },
      "Purple": {
        "Case rails": "#d4c6dd",
        "Rear glass": "#e6dbea",
        "Camera surround": "#d9cbe2",
        "Lens outer trim": "#c6b8d0",
        "Rear device mark": "#a394b1"
      },
      "Starlight": {
        "Case rails": "#e6dfcf",
        "Rear glass": "#f8f1e6",
        "Camera surround": "#f1e9dd",
        "Lens outer trim": "#dfd6c8",
        "Rear device mark": "#b7ae9f"
      },
      "Product Red": {
        "Case rails": "#a90423",
        "Rear glass": "#d91933",
        "Camera surround": "#c5102a",
        "Lens outer trim": "#ae051f",
        "Rear device mark": "#96101e"
      },
      "Blue": {
        "Case rails": "#98afc6",
        "Rear glass": "#b7c8dc",
        "Camera surround": "#a8bdd3",
        "Lens outer trim": "#8aabc5",
        "Rear device mark": "#758fae"
      },
      "Yellow": {
        "Case rails": "#f5d46c",
        "Rear glass": "#fae399",
        "Camera surround": "#f7de86",
        "Lens outer trim": "#e7c158",
        "Rear device mark": "#c9a44e"
      }
    }
  },
  "15plus": {
    "url": "assets/iphone-3d/15plus-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "Case rails": "#292d30",
        "Rear glass": "#3a3d40",
        "Camera surround": "#35383a",
        "Lens outer trim": "#2a2d31",
        "Rear device mark": "#444a4d"
      },
      "Green": {
        "Case rails": "#c3d9c6",
        "Rear glass": "#d9e9d7",
        "Camera surround": "#d0e3ce",
        "Lens outer trim": "#bccfb9",
        "Rear device mark": "#98b7a5"
      },
      "Yellow": {
        "Case rails": "#eadca4",
        "Rear glass": "#f5ebbf",
        "Camera surround": "#f2e6b4",
        "Lens outer trim": "#e2d294",
        "Rear device mark": "#bbae7f"
      },
      "Pink": {
        "Case rails": "#e7bac6",
        "Rear glass": "#f7dce3",
        "Camera surround": "#f1d2dc",
        "Lens outer trim": "#e5b6c4",
        "Rear device mark": "#bd9ca9"
      },
      "Blue": {
        "Case rails": "#b5cbd6",
        "Rear glass": "#d3e4ec",
        "Camera surround": "#c7dce7",
        "Lens outer trim": "#b3ccd8",
        "Rear device mark": "#91aebc"
      }
    }
  },
  "15pro": {
    "url": "assets/iphone-3d/15pro-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black Titanium": {
        "Case rails": "#3a3b3c",
        "Rear glass": "#454547",
        "Camera surround": "#404042",
        "Lens outer trim": "#363739",
        "Rear device mark": "#4a4c4d"
      },
      "White Titanium": {
        "Case rails": "#cdcac4",
        "Rear glass": "#e9e7e3",
        "Camera surround": "#ddd9d2",
        "Lens outer trim": "#d1cec7",
        "Rear device mark": "#aaa6a0"
      },
      "Blue Titanium": {
        "Case rails": "#354253",
        "Rear glass": "#465365",
        "Camera surround": "#3a4558",
        "Lens outer trim": "#354053",
        "Rear device mark": "#535f74"
      },
      "Natural Titanium": {
        "Case rails": "#a8a195",
        "Rear glass": "#bcb4a8",
        "Camera surround": "#b3aca0",
        "Lens outer trim": "#a19a8f",
        "Rear device mark": "#928b80"
      }
    }
  },
  "16pro": {
    "url": "assets/iphone-3d/16pro-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black Titanium": {
        "Case rails": "#383737",
        "Rear glass": "#49494b",
        "Camera surround": "#414143",
        "Lens outer trim": "#3a3a3d",
        "Rear device mark": "#535356"
      },
      "White Titanium": {
        "Case rails": "#cdcac7",
        "Rear glass": "#ecebe8",
        "Camera surround": "#e1ded9",
        "Lens outer trim": "#d1ceca",
        "Rear device mark": "#aaabaa"
      },
      "Natural Titanium": {
        "Case rails": "#a7a29c",
        "Rear glass": "#bcb9b3",
        "Camera surround": "#b1ada6",
        "Lens outer trim": "#a6a19b",
        "Rear device mark": "#8f8b84"
      },
      "Desert Titanium": {
        "Case rails": "#bf9c82",
        "Rear glass": "#d9bcab",
        "Camera surround": "#cfad98",
        "Lens outer trim": "#b48f78",
        "Rear device mark": "#ac8a73"
      }
    }
  },
  "18pro": {
    "url": "assets/iphone-3d/18pro-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "Case rails": "#2b2c2f",
        "Rear glass": "#333437",
        "Camera surround": "#303136",
        "Lens outer trim": "#242529",
        "Rear device mark": "#434447"
      },
      "Silver": {
        "Case rails": "#c9cccf",
        "Rear glass": "#e9e9eb",
        "Camera surround": "#d5d7da",
        "Lens outer trim": "#c6c8cd",
        "Rear device mark": "#b1b3b7"
      },
      "Glacier": {
        "Case rails": "#96afbf",
        "Rear glass": "#b5cad7",
        "Camera surround": "#a5bdcd",
        "Lens outer trim": "#87a4b8",
        "Rear device mark": "#7896ae"
      },
      "Burgundy": {
        "Case rails": "#683037",
        "Rear glass": "#762f3a",
        "Camera surround": "#6b3038",
        "Lens outer trim": "#56232b",
        "Rear device mark": "#8d4850"
      }
    }
  },
  "18promax": {
    "url": "assets/iphone-3d/18promax-detail.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; Recessed charging port and web optimization",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "Case rails": "#2b2c2f",
        "Rear glass": "#333437",
        "Camera surround": "#303136",
        "Lens outer trim": "#242529",
        "Rear device mark": "#434447"
      },
      "Silver": {
        "Case rails": "#c9cccf",
        "Rear glass": "#e9e9eb",
        "Camera surround": "#d5d7da",
        "Lens outer trim": "#c6c8cd",
        "Rear device mark": "#b1b3b7"
      },
      "Glacier": {
        "Case rails": "#96afbf",
        "Rear glass": "#b5cad7",
        "Camera surround": "#a5bdcd",
        "Lens outer trim": "#87a4b8",
        "Rear device mark": "#7896ae"
      },
      "Burgundy": {
        "Case rails": "#683037",
        "Rear glass": "#762f3a",
        "Camera surround": "#6b3038",
        "Lens outer trim": "#56232b",
        "Rear device mark": "#8d4850"
      }
    }
  },
  "16e": {
    "url": "assets/iphone-3d/16e-connector2.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "28deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; charging socket recessed into the frame",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "finish_frame": "#202023",
        "finish_back": "#252528",
        "finish_camera_rim": "#242528",
        "finish_mark": "#373739"
      },
      "White": {
        "finish_frame": "#cecfce",
        "finish_back": "#efefec",
        "finish_camera_rim": "#dadada",
        "finish_mark": "#b3b3b6"
      }
    }
  },
  "17e": {
    "url": "assets/iphone-3d/17e-connector2.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "28deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; charging socket recessed into the frame",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Black": {
        "finish_frame": "#202023",
        "finish_back": "#252528",
        "finish_camera_rim": "#242528",
        "finish_mark": "#373739"
      },
      "White": {
        "finish_frame": "#d3d3d2",
        "finish_back": "#f2f1ef",
        "finish_camera_rim": "#dfdfdf",
        "finish_mark": "#b3b4b8"
      },
      "Soft Pink": {
        "finish_frame": "#e0b5bc",
        "finish_back": "#f1d8de",
        "finish_camera_rim": "#e3b9c2",
        "finish_mark": "#c597a2"
      }
    }
  },
  "13mini": {
    "url": "assets/iphone-3d/13mini-connector2.glb",
    "author": "AppleTrade.ae",
    "source": "https://support.apple.com/en-us/108044",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "previewNote": "independent preview",
    "changes": "Model-specific reconstruction checked against Apple’s product reference; illustrated display and finishes; charging socket recessed into the frame",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Midnight": {},
      "Starlight": {},
      "Product Red": {},
      "Blue": {},
      "Pink": {},
      "Green": {}
    },
    "nativeVariants": [
      "Starlight",
      "Product Red",
      "Blue",
      "Pink",
      "Green"
    ],
    "adaptedFinish": true
  },
  "duo": {
    "url": "assets/iphone-3d/duo-folded-camera-port.glb",
    "openUrl": "assets/iphone-3d/duo-unfolded-camera-port.glb",
    "author": "AppleTrade.ae",
    "source": "https://www.apple.com/ae/iphone-duo/",
    "orientation": "0deg 0deg 0deg",
    "startOrbit": "151deg 79deg auto",
    "openOrbit": "12deg 80deg auto",
    "previewNote": "independent preview",
    "changes": "Separate folded and unfolded views, based on Apple device dimensions and exterior details. Illustrative finish and display. Rear optical housings and camera plateau reshaped; USB-C rebuilt on the cover-display half.",
    "componentSource": "https://sketchfab.com/3d-models/iphone-13-free-c9c0d15472fd4537aa904e290848f142",
    "finishes": {
      "Night Sky": {
        "Duo frame": "#172031",
        "Duo rear": "#242c38",
        "Duo camera shelf": "#303a4b",
        "Duo camera trim": "#4c596a",
        "Duo rear mark": "#353e4b",
        "Duo hinge": "#1d2838"
      },
      "Star White": {
        "Duo frame": "#c6c9cb",
        "Duo rear": "#eeece7",
        "Duo camera shelf": "#e7e7e3",
        "Duo camera trim": "#bfc7ce",
        "Duo rear mark": "#c8c9c8",
        "Duo hinge": "#c1c6cc"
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
  const entries = Object.entries(paint).map(([name, value]) => {
    const material = viewer.model?.materials.find(m => m.name === name);
    const pbr = material?.pbrMetallicRoughness;
    const opts = typeof value === 'string' || Array.isArray(value) ? { color:value } : value;
    if (!pbr || typeof pbr.setBaseColorFactor !== 'function' ||
        (opts.dropColorTexture && typeof pbr.baseColorTexture?.setTexture !== 'function') ||
        (opts.emissive && typeof material.setEmissiveFactor !== 'function')) {
      throw Error('Finish material unavailable: ' + name);
    }
    return [material, pbr, opts];
  });
  entries.forEach(([material, pbr, opts]) => {
    if (opts.dropColorTexture) pbr.baseColorTexture.setTexture(null);
    if (opts.emissive) material.setEmissiveFactor(opts.emissive);
    pbr.setBaseColorFactor(opts.color);
  });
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
  const photoPreferred = prior?.photoPreferred ?? photo.id !== 'mainPhoto';
  const state = { key, photo, device, photoPreferred, wants3D: Boolean(choice && !photoPreferred), foldedOpen: Boolean(choice?.asset.openUrl && prior?.device === device && prior.foldedOpen), portView: Boolean(choice && prior?.device === device && prior.portView), viewer: null };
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
  const adapted = asset.adaptedFinish || Object.keys(materials).length !== 0;
  const namedVariant = asset.nativeVariants?.includes(finish) ? finish : null;
  const previousOrbit = prior?.device === device ? prior.viewer?.getCameraOrbit?.() : null;
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'at-view-toggle'; toggle.setAttribute('aria-pressed','false');
  toggle.textContent = '3D view'; host.append(toggle); status.textContent = finish + ' product photo';
  const fold = asset.openUrl ? document.createElement('button') : null;
  if (fold) {
    fold.type = 'button'; fold.className = 'at-view-toggle';
    Object.assign(fold.style,{left:'auto',right:'12px',display:'none'});
    fold.hidden = true; fold.style.display = 'none';
    fold.addEventListener('click', () => {
      if (!state.viewer || !state.wants3D || states.get(host) !== state) return;
      state.foldedOpen = !state.foldedOpen;
      state.viewer.remove(); state.viewer = null;
      host.classList.remove('at-show-3d'); ports.hidden = true; viewMode(false); fold.hidden = true; fold.style.display = 'none';
      loadView(true);
    });
    host.append(fold);
  }
  const ports = document.createElement('button');
  ports.type = 'button'; ports.className = 'at-view-reset';
  ports.style.top = fold ? '58px' : '12px';
  ports.style.right = '12px';
  ports.textContent = 'Charging port';
  ports.setAttribute('aria-label','Show charging port');
  ports.setAttribute('aria-pressed','false');
  ports.hidden = true;
  host.append(ports);
  function viewMode(on) {
    state.portView = on;
    ports.textContent = on ? 'Reset view' : 'Charging port';
    ports.setAttribute('aria-label', on ? 'Reset 3D view' : 'Show charging port');
    ports.setAttribute('aria-pressed', String(on));
  }
  viewMode(state.portView);
  const chargingOrbit = () => state.foldedOpen ? '8deg 160deg auto' : '22deg 157deg auto';
  const pressOrbit = () => state.foldedOpen ? asset.openOrbit : (asset.startOrbit || '35deg 75deg auto');
  ports.addEventListener('click', () => {
    if (!state.viewer || !state.wants3D || states.get(host) !== state) return;
    viewMode(!state.portView);
    state.viewer.setAttribute('camera-orbit', state.portView ? chargingOrbit() : pressOrbit());
    state.viewer.jumpCameraToGoal?.();
  });
  function show() {
    ports.hidden = false;

    if (fold) { fold.hidden = false; fold.style.display = ''; fold.textContent = state.foldedOpen ? 'Fold phone' : 'Unfold phone'; fold.setAttribute('aria-pressed',String(state.foldedOpen)); }
    host.classList.add('at-show-3d');
    toggle.disabled = false; toggle.textContent = 'Photo'; toggle.setAttribute('aria-pressed','true');
    status.replaceChildren(document.createTextNode(finish + (adapted ? ' · adapted finish · ' : ' · ') + (asset.previewNote ? asset.previewNote + ' · ' : '')),
      attributionLink(asset.source, asset.author), ...(asset.componentSource ? [document.createTextNode(' · '), attributionLink(asset.componentSource, 'mark: kirigami318, CC BY 4.0')] : [document.createTextNode(' · '), attributionLink(license, 'CC BY 4.0')]));
    if (asset.changes) status.title = asset.changes + (adapted ? '; finish colours adapted by AppleTrade.ae' : '');
    else status.title = adapted ? 'Finish colours adapted by AppleTrade.ae' : '';
  }
  function loadView(resetOrbit = false) {
    state.wants3D = true; state.photoPreferred = false; toggle.disabled = true;
    status.textContent = 'Loading ' + finish + ' 3D preview…'; status.title = '';
    let view;
    function fail() {
      clearTimeout(state.timer);
      if (states.get(host) !== state) return;
      view?.remove(); state.viewer = null; ports.hidden = true; viewMode(false); state.wants3D = false; if (fold) { fold.hidden = true; fold.style.display = 'none'; }
      host.classList.remove('at-show-3d'); toggle.disabled = false; toggle.textContent = 'Retry 3D';
      toggle.setAttribute('aria-pressed','false'); status.textContent = '3D unavailable · ' + finish + ' product photo';
    }
    state.timer = setTimeout(fail, 45000);
    loadLibrary().then(() => {
      if (states.get(host) !== state || !state.wants3D) return;
      view = document.createElement('model-viewer');
      view.setAttribute('camera-controls',''); view.setAttribute('touch-action','pan-y');
      view.setAttribute('interaction-prompt','none'); view.setAttribute('loading','eager');
      view.setAttribute('orientation', asset.orientation);
      const orbit = resetOrbit ? null : previousOrbit;
      view.setAttribute('camera-orbit', state.portView ? chargingOrbit() : orbit && [orbit.theta, orbit.phi, orbit.radius].every(Number.isFinite)
        ? orbit.theta + 'rad ' + orbit.phi + 'rad ' + orbit.radius + 'm' : (state.foldedOpen ? asset.openOrbit : (asset.startOrbit || '35deg 75deg auto')));
      view.setAttribute('max-camera-orbit', 'Infinity 177deg Infinity');
      view.setAttribute('alt', model.name + ' in ' + finish + ', independent 3D preview');
      function ready() {
        if (states.get(host) !== state || !state.wants3D || !view.isConnected) return;
        clearTimeout(state.timer);
        try { applyFinish(view, materials); } catch (_) { fail(); return; }
        state.viewer = view; show();
      }
      view.addEventListener('error', fail, { once:true });
      view.addEventListener('load', () => {
        if (states.get(host) !== state || !state.wants3D || !view.isConnected) return;
        if (!namedVariant) { ready(); return; }
        if (!view.availableVariants?.includes(namedVariant)) { fail(); return; }
        view.addEventListener('variant-applied', ready, { once:true });
        view.variantName = namedVariant;
      }, { once:true });
      host.append(view); view.src = state.foldedOpen ? asset.openUrl : asset.url;
    }).catch(fail);
  }
  toggle.addEventListener('click', () => {
    if (host.classList.contains('at-show-3d')) {
      state.wants3D = false; state.photoPreferred = true; ports.hidden = true; if(fold) { fold.hidden = true; fold.style.display = 'none'; } host.classList.remove('at-show-3d'); toggle.textContent = '3D view';
      toggle.setAttribute('aria-pressed','false'); status.textContent = finish + ' product photo'; status.title = '';
    } else if (state.viewer) {
      state.wants3D = true; state.photoPreferred = false; show();
    } else loadView();
  });
  if (state.wants3D) loadView();
}
window.ATViewer = { update, hasFinish: (model, category, finish) => Boolean(getChoice(model, category, finish)) };
}());
