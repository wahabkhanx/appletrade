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
    "orientation": "0deg 0deg 0deg",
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
    "orientation": "0deg 0deg -90deg",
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
    "orientation": "0deg 0deg -90deg",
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
    "orientation": "0deg 0deg -90deg",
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
        "Material.009": "#515255",
        "Material.011": "#505052",
        "Material.008": "#3e4044",
        "Material.001": "#393b3d",
        "Material.013": "#393b3d"
      },
      "Silver": {
        "Material.009": "#e5e6e4",
        "Material.011": "#e1e2e1",
        "Material.008": "#c5c7c7",
        "Material.001": "#edecea",
        "Material.013": "#edecea"
      },
      "Gold": {
        "Material.009": "#dfc0a6",
        "Material.011": "#d4b89f",
        "Material.008": "#af9379",
        "Material.001": "#e1c7af",
        "Material.013": "#e1c7af"
      },
      "Midnight Green": {
        "Material.009": "#5f776b",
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
// The 2020 SE shares the exterior layout of the 2022 SE. Preview only.
assets.se2={...assets.se3,changes:'SE 2020 exterior adapted from SE 2022. Illustrative finishes.',finishes:{
  Black:{'Material.001':'#202125','AppleTrade outer trim':'#34353a','Material.014':'#202125'},
  White:{'Material.001':'#f5f5f3','AppleTrade outer trim':'#ceced0','Material.014':'#f5f5f3'},
  'Product Red':assets.se3.finishes['Product Red']
}};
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
// Layer optical coatings, aperture and reflections in each rear pupil's local space.
// Reuse the source mesh and compressed buffers, including for the hinged Duo.
function optics(buffer) {
  const bytes=new DataView(buffer), length=bytes.getUint32(12,true);
  const g=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,length)));
  if(g.materials.some(m=>m.name==='Duo rear'))displayArt(g);
  const layers=[
    [1.08,0,0,[.068,.103,.145],.78,.22],
    [1.015,0,0,[.004,.008,.016],.23,.16],
    [.78,0,0,[.022,.048,.086],.46,.13],
    [.72,0,0,[.009,.019,.045],.32,.18],
    [.5,0,0,[.001,.002,.006],.15,.14],
    [.135,.26,-.34,[.092,.166,.28],.42,.09],
    [.047,.35,-.36,[.42,.62,.85],.25,.1],
    [.07,-.31,.25,[.055,.066,.14],.35,.14]
  ];
  const ids=layers.map(([,,,rgb,metallicFactor,roughnessFactor],i)=>g.materials.push({
    name:'Optic layer '+i,pbrMetallicRoughness:{baseColorFactor:[...rgb,1],metallicFactor,roughnessFactor}
  })-1);
  g.nodes.slice().forEach(node=>{
    const src=g.meshes[node.mesh],p=src?.primitives[0];
    if(!p || g.materials[p.material]?.name!=='Lens centre')return;
    const {min,max}=g.accessors[p.attributes.POSITION],center=min.map((v,i)=>(v+max[i])/2),r=(max[0]-min[0])/2;
    node.children ||= [];
    layers.forEach(([scale,x,z],i)=>{
      const mesh=g.meshes.push({primitives:[{...p,material:ids[i]}]})-1;
      const translation=[center[0]*(1-scale)+x*r,min[1]-r*(.006+i*.004)-center[1]*.12,center[2]*(1-scale)+z*r];
      node.children.push(g.nodes.push({mesh,translation,scale:[scale,.12,scale]})-1);
    });
  });
  const json=new TextEncoder().encode(JSON.stringify(g)),size=(json.length+3)&~3;
  const head=new Uint8Array(20+size);head.fill(32);head.set(new Uint8Array(buffer,0,20));head.set(json,20);
  const header=new DataView(head.buffer);header.setUint32(8,buffer.byteLength+size-length,true);header.setUint32(12,size,true);
  return URL.createObjectURL(new Blob([head,new Uint8Array(buffer,20+length)],{type:'model/gltf-binary'}));
}
const previews=new Map();
async function source(url){
  if(url.includes('12promax')||!/(-detail|duo-.*)\.glb$/.test(url))return url;
  if(!previews.has(url))previews.set(url,fetch(url).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(optics).catch(()=>{previews.delete(url);return url}));
  return previews.get(url);
}
function displayArt(g){
  for(const n of g.nodes)if(n.name?.includes('OLED')){n.translation??=[0,0,0];n.translation[1]+=n.name==='Cover OLED'?-.045:.045}
  const canvas=document.createElement('canvas');canvas.width=canvas.height=768;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#060e22';ctx.fillRect(0,0,768,768);
  for(const [x,y,r,rotation,color] of [[80,120,650,.64,'#688ee1'],[710,700,600,.64,'#4363ab'],[440,440,505,-.65,'#659aba'],[330,330,440,-.65,'#a9daff']]){
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.scale(1,.6);
    const grad=ctx.createRadialGradient(0,0,0,0,0,r);
    for(const [t,c] of [[0,'#080f22'],[.66,'#0c1c39'],[.91,'#284e86'],[.992,color],[1,'#d3edff']])grad.addColorStop(t,c);
    ctx.fillStyle=grad;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  const source=(g.images??=[]).push({uri:canvas.toDataURL('image/jpeg',.91)})-1;
  const index=(g.textures??=[]).push({source})-1;
  for(const mat of g.materials)if(/display art/i.test(mat.name)){
    mat.emissiveTexture={index};mat.emissiveFactor=[.93,.93,.93];
    mat.pbrMetallicRoughness.roughnessFactor=.34;
  }
}
const style=document.createElement('style');
style.textContent=`
.at-view-host.studio{isolation:isolate;min-height:455px!important;background:radial-gradient(ellipse at 54% 39%,#fff 8%,#f1f2f5 69%,#e5e7eb)!important}
.at-front #picture.studio{min-height:clamp(515px,46vw,660px)!important}
.studio.at-view-host model-viewer{inset:44px 0 auto;height:calc(100% - 142px);background:transparent;--progress-bar-color:#23242a;--progress-bar-height:0px;--poster-color:transparent;outline-offset:-3px}
.studio .at-view-status{background:none;bottom:4px;padding:4px 10px;font-size:10px;color:#575b65;line-height:1.35}

.studio .at-view-status{display:flex;justify-content:center;align-items:center;gap:9px;min-height:36px;padding:0 6px;font:500 12px/1.25 -apple-system,BlinkMacSystemFont,Arial,sans-serif}
.studio .at-view-status button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;text-decoration:underline;text-underline-offset:3px;padding:9px 3px}
.at-credits{border:0;border-radius:23px;padding:25px;width:min(385px,90vw);box-sizing:border-box;background:white;color:#26272a;text-align:left;font:14px/1.55 -apple-system,BlinkMacSystemFont,Arial,sans-serif}
.at-credits::backdrop{background:#0f111882;backdrop-filter:blur(4px)}
.at-credits h2{font-size:21px;margin:0 0 12px}
.at-credits a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.at-credits p{color:#51535c;font:inherit;margin:10px 0}
.at-credits button{cursor:pointer;padding:10px 19px;background:#191a1f;color:white;border:0;border-radius:22px;margin-top:8px;font:inherit}

.studio button.at-view-toggle,.studio .bar3 button{appearance:none;cursor:pointer;font:550 13px/1.2 -apple-system,BlinkMacSystemFont,Arial,sans-serif;letter-spacing:-.15px;color:#24252a;border:0;border-radius:40px;background:transparent;min-height:36px;padding:0 13px}
.studio button.at-view-toggle{top:12px;left:12px;background:#fff;box-shadow:0 1px 5px #12203a13}
.studio .bar3{position:absolute;bottom:46px;display:flex;justify-content:center;align-items:center;left:50%;transform:translateX(-50%);background:#ffffffed;border-radius:32px;box-shadow:0 4px 16px #16213e10,inset 0 0 0 1px #0001;padding:4px;white-space:nowrap;z-index:3}
.studio .bar3 button:hover,.studio button.at-view-toggle:hover{background:#e8e9ed}
.studio .bar3 button[aria-pressed=true]{background:#17181b;color:white}
.studio .bar3[hidden],.studio .at-view-toggle[hidden]{display:none!important}
.studio .bar3 button:focus-visible,.studio .at-view-toggle:focus-visible{outline:2px solid #2875e8}
.studio{container-type:inline-size}
@container (max-width:390px){.studio .bar3 button{font-size:12px;padding:0 9px}}
@container (max-width:290px){.studio .bar3 button{font-size:11px;padding:0 5px}}
@media(max-width:760px){
.at-front .at-stage2:has(.studio){grid-template-columns:minmax(0,1fr)!important}
.at-front #picture.studio{min-height:clamp(450px,65svh,555px)!important}
.at-front .at-stage2:has(.studio) .at-detail{padding:20px}
.at-front .at-stage2:has(.studio) select{font-size:16px;padding:11px}
}
`;
document.head.append(style);
const frontFacing=new Set(['air','16plus','12','12pro','12mini','13','se3','se2']);
function update(model,category,finish,photo=document.getElementById('selectedProductImage')){
  if(!photo)return;
  const host=photo.parentElement,device=category+'/'+model.id,key=device+'/'+finish,prior=states.get(host);
  if(prior?.key===key&&prior.photo===photo)return;
  prior?.cancel();
  const choice=getChoice(model,category,finish),same=prior?.device===device;
  const s={key,device,photo,preferPhoto:prior?.preferPhoto??(photo.id!=='mainPhoto'),open:same&&prior.open,mode:same?prior.mode:'Orbit'};
  let timer,serial=0,v;
  s.cancel=()=>{serial++;clearTimeout(timer)};
  states.set(host,s);
  host.classList.remove('at-show-3d');host.classList.add('at-view-host');host.classList.toggle('studio',!!choice);
  host.querySelectorAll('model-viewer,.at-view-status,.at-view-toggle,.bar3').forEach(n=>n.remove());
  const status=document.createElement('div');status.className='at-view-status';status.setAttribute('aria-live','polite');host.append(status);
  status.textContent=model.id==='se2'?'iPhone SE (2020) · All finishes':finish+' · Product photo';
  if(!choice)return;
  const {asset,materials}=choice;
  function button(parent,label,action){
    const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;parent.append(b);return b;
  }
  const toggle=button(host,'3D view',()=>{if(host.classList.contains('at-show-3d')){s.preferPhoto=true;hide()}else if(v?.loaded)show();else load()});
  toggle.className='at-view-toggle';
  const fold=asset.openUrl?button(host,'Unfold',()=>{s.open=!s.open;s.mode='Orbit';load()}):null;
  if(fold){fold.className='at-view-toggle';fold.style.cssText='left:auto;right:12px';fold.hidden=true}
  const bar=document.createElement('div');bar.className='bar3';bar.hidden=true;bar.setAttribute('role','group');bar.setAttribute('aria-label','3D viewing angle');host.append(bar);
  const modes=['Orbit','Front','Back','Camera','Port'];
  const buttons=modes.map(m=>button(bar,m,()=>{s.mode=m;pose()}));
  buttons[0].title='Reset view and drag to rotate';buttons[4].title='Charging port';
  function pose(){
    const mode=s.mode,back=frontFacing.has(model.id)||parseInt(asset.startOrbit)===151?180:0;
    const front=180-back,angle=back?155:25;
    const orbit={Orbit:s.open?asset.openOrbit:angle+'deg 80deg auto',Front:front+'deg 90deg auto',Back:back+'deg 90deg auto',Camera:(back?168:12)+'deg 79deg auto',Port:'10deg 166deg auto'};
    const h=v.getDimensions().y,center=v.getBoundingBoxCenter(),camera=mode==='Camera',port=mode==='Port';
    const target=camera||port?[center.x+(s.open?(camera ? .35 : -.35):0)*h,center.y+h*(port?-.46:model.id==='duo' ? .34 : .32),center.z].map(n=>n+'m').join(' '):'auto auto auto';
    v.cameraTarget=target;v.cameraOrbit=orbit[mode];
    v.fieldOfView=(camera?(s.open?13:16):port?20:model.id==='14promax'?20:30)+'deg';
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(modes[i]===mode)));
  }
  function hide(){
    bar.hidden=true;if(fold)fold.hidden=true;
    host.classList.remove('at-show-3d');toggle.textContent='3D view';status.textContent=model.id==='se2'?'iPhone SE (2020) · All finishes':finish+' · Product photo';
  }
  function show(){
    s.preferPhoto=false;toggle.disabled=false;toggle.textContent='Photo';host.classList.add('at-show-3d');bar.hidden=false;
    if(fold){fold.hidden=false;fold.textContent=s.open?'Fold':'Unfold'}
    status.replaceChildren(finish+' · ');
    const credit=button(status,'3D credits',()=>{
      const modal=document.createElement('dialog');
      modal.className='at-credits';modal.setAttribute('aria-label','3D credits for '+model.name);
      const title=document.createElement('h2');title.textContent=model.name;modal.append(title);
      function line(...parts){const p=document.createElement('p');p.append(...parts);modal.append(p)}
      line('3D illustration · ',finish);
      line('Source · ',attributionLink(asset.source,asset.author));
      if(asset.componentSource)line('Logo geometry · ',attributionLink(asset.componentSource,'kirigami318'));
      line('Licence · ',attributionLink(license,'CC BY 4.0'));
      if(asset.changes)line(asset.changes);
      line('AppleTrade.ae adapted the lighting and finishes. Colours and details are illustrative.');
      if(/(-detail|duo-.*)\.glb$/.test(asset.url)&&model.id!=='12promax')line('Additional lens details by AppleTrade.ae.');
      button(modal,'Close',()=>modal.close());
      modal.addEventListener('close',()=>modal.remove(),{once:true});
      document.body.append(modal);modal.showModal();
    });
    credit.setAttribute('aria-haspopup','dialog');
  }
  async function load(){
    s.cancel();const ticket=serial;hide();v?.remove();v=null;toggle.disabled=true;toggle.textContent='Loading 3D…';
    status.textContent='Preparing '+model.name+' · '+finish;
    let done=false;
    function fail(){
      if(ticket!==serial||done)return;
      s.cancel();v?.remove();v=null;hide();toggle.disabled=false;toggle.textContent='Retry 3D';status.textContent='3D unavailable · '+finish;
    }
    timer=setTimeout(fail,45000);
    try{
      const [url]=await Promise.all([source(s.open?asset.openUrl:asset.url),loadLibrary()]);
      if(ticket!==serial)return;
      v=document.createElement('model-viewer');
      for(const [k,value] of Object.entries({'camera-controls':'','touch-action':'pan-y','interaction-prompt':'none',loading:'eager',orientation:asset.orientation,
        'min-field-of-view':'7deg','max-field-of-view':'45deg','max-camera-orbit':'Infinity 178deg Infinity',
        'shadow-intensity':'0.8','shadow-softness':'0.95',exposure:'1.13',alt:model.name+' in '+finish+'. Drag to rotate, pinch to zoom.'}))v.setAttribute(k,value);
      v.addEventListener('error',fail,{once:true});
      v.addEventListener('progress',e=>{if(serial===ticket&&!done)status.textContent=model.name+' · Loading 3D '+Math.floor(e.detail.totalProgress*100)+'%'});
      function ready(){
        if(ticket!==serial||done)return;
        try{
          applyFinish(v,materials);
          // The back and the polished band use separate materials on this mesh.
          if(model.id==='11promax'){
            for(const mat of v.model.materials){
              const rear=mat.name==='Material.009';
              if(!rear&&mat.name!=='Material.008')continue;
              const surface=mat.pbrMetallicRoughness;
              surface.setMetallicFactor(rear ? .13:.69);
              surface.setRoughnessFactor(rear ? .46:.2);
            }
          }
          for(const mat of v.model.materials){
            if(!/^(Case rails|Duo frame|Duo hinge|Duo camera trim|Lens outer trim|Anodized_aluminum|Duo rear|Rear glass|Frosted_glass|Lens sapphire)$/i.test(mat.name))continue;
            const p=mat.pbrMetallicRoughness;
            if(model.id==='17pro' && mat.name==='Frosted_glass')mat.normalTexture?.setTexture(null);
            if(/^(Case rails|Duo frame|Duo hinge|Duo camera trim|Lens outer trim|Anodized_aluminum)$/i.test(mat.name)){p.setMetallicFactor(.64);p.setRoughnessFactor(.29)}
            if(/^(Duo rear|Rear glass|Frosted_glass)$/.test(mat.name)){p.setMetallicFactor(.16);p.setRoughnessFactor(.38)}
            if(mat.name==='Lens sapphire'){p.setRoughnessFactor(.11);p.setMetallicFactor(.42)}
          }
          pose();v.jumpCameraToGoal();clearTimeout(timer);show();done=true;
        }catch(error){console.warn(error);fail()}
      }
      v.addEventListener('load',()=>{
        if(ticket!==serial)return;
        if(!asset.nativeVariants?.includes(finish))return ready();
        if(!v.availableVariants.includes(finish))return fail();
        v.addEventListener('variant-applied',ready,{once:true});v.variantName=finish;
      },{once:true});
      host.append(v);v.src=url;
    }catch(error){fail()}
  }
  if(!s.preferPhoto)load();
}
window.ATViewer={update,hasFinish:(model,category,finish)=>Boolean(getChoice(model,category,finish))};
}());
