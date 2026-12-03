// Generado por scripts/process-team.mjs — no editar a mano.
export interface TeamPhoto {
  order: number;
  slug: string;
  /** Vacío = foto sin nombre (no muestra texto). */
  name: string;
  role: string;
  /** true → vive en Blob bajo team/color/; false → bajo team/ (blanco y negro). */
  color: boolean;
  width: number;
  height: number;
  blurDataURL: string;
}

export const teamPhotos: TeamPhoto[] = [
  {
    "order": 1,
    "slug": "alex-mitri",
    "name": "Alex Mitri",
    "role": "Owner & CEO",
    "color": true,
    "width": 1280,
    "height": 1600,
    "blurDataURL": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JbACdMoMgg0k9YF77RZt1WFQAAPyPvDbcA/gZrJ/sika0u0gQ4clXPawZIU7U7zSHKkxb+2qImdivPqRXb2smewts0CXVxPhvXfzunkzxKEn0l+g/bLbI7ZsPVMQF7cqg+35jdf8UqO2FAIDj3VaAM56BJFQ13tgEMFtZcB1zoTcAAAA="
  },
  {
    "order": 2,
    "slug": "jessica-ciappa",
    "name": "Jessica Ciappa",
    "role": "Owner & COO",
    "color": true,
    "width": 1087,
    "height": 1359,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYgCdMoAB0Qv2m5PjyADzj1Dbbdl5sOMoGe4xN0m3pVwoobLg2AkfQyIE6lUmVsx6mxy24tOCkfnWTGy//v4+CGja8yHTHvHI9/HOB1PAO5wSjZ8uDoDaSkwQTI3eziAAAA=="
  },
  {
    "order": 3,
    "slug": "maria-laura-carballo",
    "name": "Maria Laura Carballo",
    "role": "Finance and Accounting",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUAAvTVomU3uRWj6yAAD9zzQbFanJD83visb/2AVBawXe+TYThZj+lwH5heq6d/xlu8prZSlzjvKmOQdQ+PlnPsKY6VYxseyhVi9p3JNCczrEq6dKYHJMQwgA"
  },
  {
    "order": 4,
    "slug": "daniel-lujan",
    "name": "Daniel Luján",
    "role": "Accounting",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUGCAxf8BS3kj5ggSLHQMAAD9Gacsud2jrRpLDqjWNP33wq8ADo/RGUXyvtaG/lRPcgkzgCpf/ERP8grXcp1R2TcFYD1jGJLYXSB14WGiSytsbRXWtiW9OLyIrNAAAA=="
  },
  {
    "order": 5,
    "slug": "tania-urzua",
    "name": "Tania Urzua",
    "role": "Sales Director",
    "color": true,
    "width": 847,
    "height": 1059,
    "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JaAC7H8ABz01LYdBpd5MdaQAA/sBJIeaWqbkxTpTBGznY6NBJr2hOGRBPKE7RV8QzfysyPyukdW/5oph6S67DC3c7ZZZ4XvPOK0F3dgrRyK7sATkUsNWBdoxxuQ5Mz0OqQAAA"
  },
  {
    "order": 6,
    "slug": "constanza-candussi",
    "name": "Constanza Candussi",
    "role": "Sales & Operations",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwAAJr2R4Zcjju2AAMvdzjOY6O8Qd9hzpQRBgxuincjyawOlOAgWucZn9MWEtA469j629XX4H16WX17/LjF3X58BIbasmU5dY7iROGPN2AldQp27CqNCwAA="
  },
  {
    "order": 7,
    "slug": "mili-recalde",
    "name": "Mili Recalde",
    "role": "Sales",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAXtA6SCufYTYAAPucmUyBD78wuK7izoMp/3yoBcFXqC6uWYFGHjM0Rcq6LQDJKxcBwS8xs3w8s5k9Zns0iXgxPHZSXVHRbZI5hFTSBZ+1/5fb3lHMDhfiivXPm7tph4fbtJKYAAAA"
  },
  {
    "order": 8,
    "slug": "martin-palacio",
    "name": "Martin Palacio",
    "role": "Sales",
    "color": false,
    "width": 302,
    "height": 378,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JZwDLMagBZvlSNWeTcRNAAPyq52rGkpZdnz7Ka/BTfrfTogFJ8Ph2r5n1b/EAn8PbVDc4OAsw5J6pBRGzCowPMBqk4TbvjrfOMf0cs6I3IgUtvjvSsCEb0ScHTKXm4l7WtFByKrwgxZgA/WIAAA=="
  },
  {
    "order": 9,
    "slug": "augusto-carna",
    "name": "Augusto Carna",
    "role": "Operations Manager",
    "color": false,
    "width": 728,
    "height": 910,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAXKb1Jv/P/l9eMVAAAPY+Up9ciIEThUKPTT3+zewkA61g8O2n4psWa02le98fXoZ9Zy/ezSW7DWNjUEe3w7e5Lwcpi0w5Ihbwfxt3+b/nxSvy7J2L3GfjxJB1dVYlnf3uMhHVfBI6BYAAAA=="
  },
  {
    "order": 10,
    "slug": "agustin-arosteguichar",
    "name": "Agustin Arosteguichar",
    "role": "Logistics",
    "color": false,
    "width": 768,
    "height": 960,
    "blurDataURL": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAABwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAOcCz5mbHpxTiZPJ5zb9kaQAD+6urG+khgrApQcF1a47EMnaWiZWfLkLs3tEwMYa0ynHbQP7hW2/Pf4sKg3AEk16uHBerZMP5H9FZ3TWwu2erTDpW/pZlzvarAyQwoK8+BpZsiotdxIxREAAAA"
  },
  {
    "order": 11,
    "slug": "tomas-tagliaferri",
    "name": "Tomas Tagliaferri",
    "role": "Logistics",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdAB9YZkLpL1UgEOwAyTXe7ZxRIhAQP2g/t4hlW30noLDeC6nGKNMlTjfUeQiD/9Yapf25R0c6C7UntNUs1IZWR7x9sD46ZYWyMBF/P6e2L7vMA63XPUNweHZv+cxU08ryEAA="
  },
  {
    "order": 12,
    "slug": "juan-mansilla",
    "name": "Juan Mansilla",
    "role": "Host & House Manager Los Chañares",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgBArzn+F5pEHpRYp7XsAA/iUt4NSLdaTqK+ymklm2H+6fSb0pn5OmqsI345D3wmHma7yCkqBDpL4MJ0HSyiFqW70OzNzYC30UWjL6lsMO7o5Q8Q2/S3J/QN89Kvj5fyoAAAA="
  },
  {
    "order": 14,
    "slug": "raul-grigolato",
    "name": "Raul Grigolato",
    "role": "Chef",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdAYwmpo1XLYCHbuUus44AAOmQcqJ2+HYYrmYZAQkCrbbE9kqjH+8vbg0jukNCgSGHaWwigBrt7KJYcl7UXbdjkf7XrDbyTxYOFEr2on38kb9XPM225vO5QlZ7XAAAAA=="
  },
  {
    "order": 15,
    "slug": "cristian-zabala",
    "name": "Cristian Zabala",
    "role": "Chef",
    "color": false,
    "width": 900,
    "height": 1125,
    "blurDataURL": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAADwAwCdASoQABQAPu1kqU4ppaOiMAgBMB2JZwAD43oOAKUnfOwHzEkkAP7tN26j46zDhaG/kSWnc3to9675fLWIV88lB9Wc2l/6yGX3VDBZUHuo36FG00XZTkPdULPbUHDM7YN3UJIc4RFTUrdnXErQaOsAAA=="
  },
  {
    "order": 17,
    "slug": "mariel-casas",
    "name": "Mariel Casas",
    "role": "Housekeeper",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAATvvWsVb1tqeMiad3cAD+FKoeEdlIgKf3xbZjXsvjhOy58899ezI6ck8L26PcsslnwM/8n99cdcrTofaGfkomwvkB1fQwE4jfSp6gKOKUs4zJI2f4rViSdgAA"
  },
  {
    "order": 17,
    "slug": "natalia-ribulgo",
    "name": "Natalia Ribulgo",
    "role": "Housekeeper",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAKrZ2WJVu4AoAAP6jG5nCWrmq2SG9USjsGBOIOrN1KtrbE49yCoNyAEbHbLdP/xWEdgz8aXTO45wFlAICVkFNlXAT4X9OFEqKdQAAAA=="
  },
  {
    "order": 18,
    "slug": "alicia-etchenique",
    "name": "Alicia Etchenique",
    "role": "Cook",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAV+U5FvjtalNslPZ4AAD8j+eNzg4MM8wck7G8ZG/m/DUIRoY3h8IEDcBhBVIEcqaZjcYKgDm0PoBwe/cS5rANRIjVsZS8RJ5ZKtdl4SF2Y2Deezzd85wU3M6AAAA="
  },
  {
    "order": 19,
    "slug": "natalia-cejas",
    "name": "Natalia Cejas",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdABnzo1G7MwL6PioOAADuiy5myKniCvuhpc3HBP3mipxi6tSRblApbkzDgAGDdieEQWvgWR8pJOP/j6szLTnXZ2xSliae23F5rdEdk0MvLqMkmhSpQ+mX7ZqETiAAAA=="
  },
  {
    "order": 20,
    "slug": "natalia-castillo",
    "name": "Natalia Castillo",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAnZEnqfJNxT/AADMSHsbFVNrMYnSotpQ7idakQ/j/24mDai5Za6scx79Zjkq6vavkRr2dJGqnztUp+Iag00oG0BxHnoWulduKq7peBoGGeDFR9RNUDqzwkZqK/pwzSy9oKarrcUwLAA="
  },
  {
    "order": 21,
    "slug": "noelia-castro",
    "name": "Noelia Castro",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBadAibnTNGITKsjkAAA6Rv7vDuRuE55zlyC7zXTJ5FHzf9dkvXrq3k+Kc6+wLPggEZUtTzxQxJGbFYjqb6O37/Zu57cn7kQjIGWEgxzO0sBbSPztS/Winx2uFxP8NbZ+lWktW9rMbgV/AAAAA=="
  },
  {
    "order": 22,
    "slug": "mariana-ferreyra",
    "name": "Mariana Ferreyra",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUABEXMEP/CmMqazAAPtg0/l5dPGQRCS7GVR1u5zFeXOffop+PdBohcGoF8F7YUx2klhI+bV1Ee95jpzD6iKmNkcRBnNOcOiLspiYB0OhByvtTivH+hRWGqYV+5+3ZnFQAAA="
  },
  {
    "order": 23,
    "slug": "lorena-cejas",
    "name": "Lorena Cejas",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOkJ3A6ngypBg5tQwkAAMkTU+jCkOA3b5YrUd/4KRAxyKvReTnan/8mAknJm+T5H2yXnRPDvhso65SGRtvAreqBqhQ5+HypgdmIFxpFpjMQR7+8bUhf7MWH9Hr/OAAAAA=="
  },
  {
    "order": 24,
    "slug": "yamila-tatara",
    "name": "Yamila Tatara",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBahET4KwDprczBla4WAAMuXDTQGzQu643IbqjD7t72DQhZ4hD8rtPkYPDCvPco+cUGu5NemZ6P6238ffB7L3n7Oll8k6aI5Be6QYoy+bmVj1LQr9+EH7XBZTxNAhmuzXF+DZw/euI7TE0AAAA=="
  },
  {
    "order": 25,
    "slug": "hugo-mansilla",
    "name": "Hugo Mansilla",
    "role": "Head Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdHyAANNwFeEKersnMSAD9mXvHhYYpFIgYGb71RW5ya8IjUiCutQEwWsBEHweopayJDplVgmhr6jFBqO1tOlK/xLims4lGrkA/KAHjPTPg0OYgAA=="
  },
  {
    "order": 26,
    "slug": "ruben-rivarola",
    "name": "Ruben Rivarola",
    "role": "Head Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwC06ywBSi3yjM8B+VNVAAD9RYPXGhu6i6abXD2tWMzgsLufzytQ+2Z5XByciH8oSRK4BEbp5QK/ZAa3joZhCYl+ApXGFgKnxgn/ZxbP3mzBV6DYo+AA"
  },
  {
    "order": 27,
    "slug": "gonzalo-fuentes",
    "name": "Gonzalo Fuentes",
    "role": "Field Guide",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAV+6J8mwObQAA/upF4vpLNPGhJIw0pmaarLdTV6Q0VsZ1AqipfqcvEPJlR5T4FOR9y6C9vsG4Anq9pnZmqMa6ttiDYNfSCf3cs52d2K/ag3AAAA=="
  },
  {
    "order": 28,
    "slug": "jose-prado",
    "name": "Jose Prado",
    "role": "Field Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOi//8/A3QABDQmMfAoECq5AACuD/nmTNDRnEuXtFHBfnlsz93pRmd0hk/SXcYLuQrmzT/oMxFXcMDXB/lo9DZhqHIdx2mdgJTvIfu/dKJ03SEZ6NQdMtH3gY2DThlZvyj2hTQuTFy8kQAAAA=="
  },
  {
    "order": 29,
    "slug": "ricardo-fernandez",
    "name": "Ricardo Fernández",
    "role": "Groundkeeper",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAXJE7BcH2oFwTwG0AAP6Uy0ioY52HNO4v7ndujx7eLpOw+HsCgDL1laDRGfr073z80sKSgntF4yurQfQ+VZlO0BEurH8o81Ble4gAAA=="
  },
  {
    "order": 30,
    "slug": "gustavo-moyano",
    "name": "Gustavo Moyano",
    "role": "Groundkeeper",
    "color": false,
    "width": 935,
    "height": 1169,
    "blurDataURL": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAAXfEfrNRbB21mGC8gAPzMJq15dmMIkOcpjb1IKlhw2/okrSxg8Se61b15363JOpI0mKIWM6E6JG1sKNvvl/+EySF2PQ7ENeyaqn4b9y+iAfYeq8VjTAAAAA=="
  },
  {
    "order": 31,
    "slug": "matias-mansilla",
    "name": "Matias Mansilla",
    "role": "Groundkeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAv0oiVVhyLBgAP0cyKQhc47rYqITc1+GMVSW8PZYSDc2Wu23b9cAJGMFz3V65pzObViAdjR2n54mHoqLN0EJIhHtujI/9cn+9kAhXxPgDWnG+nz+2VblD55J+jKP5w38wKAAAA=="
  },
  {
    "order": 32,
    "slug": "walter-gomez",
    "name": "Walter Gomez",
    "role": "Groundkeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JZQCdK78TgAweQmkh8IC+qgAA+lCdcOVxghZDFqAEG8ivyjxj6S69o3f8DE8isBGnvwGL9/pseSgfdsq7HoDBaeT9dvRoH1p0zVFd0FG9vovkx+G1Dxi2LvmEUD80nCy3AAAA"
  },
  {
    "order": 33,
    "slug": "team-33",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOj5AAAuxmX6L2AAPPGlNeSuVrr4kfL1WQwrIrpp5DTszAkqqvYhKuiK/Bvuy26/QdoFOdeVoL9SvDpSriR1dpt6hDCx47xWIaNrZk687eni3HmobQEWCYFQ0AA"
  },
  {
    "order": 34,
    "slug": "team-34",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUAA0SBRLQOnySfFkAPxew26X9fl96Z/fohXwdpmTmdMJ1rNGm6+r4xu5ltFQgn6NBOYGKGdvjzVQ49wGXeaZviiQmUdZ980lSE0TiU/Et7b2LzbqzlvBVaDfdZBbY8GC5RnQE3m/glc/AAAA"
  },
  {
    "order": 35,
    "slug": "team-35",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAABQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUGXawAAXptT3HKVOxJzgAP5XcnJQtVHZIjDdN5XpsS+inK7HsEYVRINydwt1B72FNfARg3UUSRb3Z/rKlMGuPDrd75gVpuvpfPBzFiD6pJG6z/cYuI27MPtcyYvjifccc9I2LrnJlJwHfJy8AUHZIAAA"
  },
  {
    "order": 36,
    "slug": "team-36",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUABRhb/axp62RCAA27hNZTp/unbtrEiizFuMj32BSdi083FHTa6QT8+xawoU1UpsaraGZykgT0OsIHaa8LQpraT0NtZAAA=="
  },
  {
    "order": 37,
    "slug": "team-37",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdABD3NIBa9p/JOAAAyuDmZTF7w7XNFFoF6dkTm00xZkzkWSDrX7r8ys3aGcAyMGPdueSTc4BXmx9OsfpFwKNXRfjPn3hyf/zKYprEaf8AAAA="
  },
  {
    "order": 38,
    "slug": "team-38",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABwAwCdASoQABQAPu1iqU2ppaQiMAgBMB2JYwC06BGS8UtrJgAA+m813+cSTyJ9WVe7Yc44KKNzjw+hOj0CClpG4vW+YWKlOzEb/XZ7RukW7qzDkpjws8N3jxAHZJGqxYPcjGn5Il3+3hax53AAAA=="
  },
  {
    "order": 39,
    "slug": "team-39",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAABQBQCdASoQABQAPu1iqU2ppaOiMAgBMB2JbACdMoMstiX+VyoBqAADkFAZJUMXXQjR6gAA/R+SrzXJq2UWBTTLqQEFK74Nn3CufXeC+5Y3vNJYkF0wnb1zowaqtvjyyWrq43hQiXPApIhT8Q5hU8ZPDx2Gf7TjbvaWzY0RLKS+TTHoZg9fsiIA"
  },
  {
    "order": 40,
    "slug": "team-40",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwC06A2p8Qb2+7drt9YA8v8EXkEIScmdjp7DjwwM+KPNhsRHiKNfW32xVVVVBaOFc7QFE1/ouO7fvoD+Pyia7pyQ4kK9VqLoUBT40BQeqXab0sh9Q124mpoUaiQijYNNUmZegAA="
  },
  {
    "order": 41,
    "slug": "team-41",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdACfEF1B8ZB8pE52AALsa/FKQOJ9j0xeHUr8XwhkXqryEmUF+xh8RgcVqLsH3eKUOaJzQzMn8nWnz49sn8ueIsr0BghsdxWSC/FuIeAbCuSIWqAAA"
  },
  {
    "order": 42,
    "slug": "team-42",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgtQAUmDyVtUBohgAA6RjMItLh9WtdV/W9WhUg4H9y1ZRjDZ8SE9vuqE8GNkhspgOOVc2uhEvz5x9lkhco93ipR5+WqWyv+Om7lwh9ZqM2AoNo5XcBacRxKy4EnI8MDTSiu6is/UOgsnsROxmBNgAAAA=="
  },
  {
    "order": 43,
    "slug": "team-43",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBWEERhQ6BamPBmM9poRRwAAyemKjECepsjUK02BNGRPOBOozDLCyY7KRA+y17Yo5kvrsuRIK8Wl4EsUposSdR9t0gXzxc69cJxRAwoUbWBHlNIP5QUVsr3T7K37TYZgQzGAAAA="
  },
  {
    "order": 44,
    "slug": "team-44",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAeDHOncBLFYAAPV+lqKMgC0H131W7tgafkne/t/xhLSwUIMoqAYBRCIQ42UqAI0ueyg9e4TkT0l377lYATzzESu+fOTq1vh8zDDmSOlinOhN111TDd0ON/KL69oTl81/+S67QAAA"
  },
  {
    "order": 45,
    "slug": "team-45",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JbACdMoJYBFgAEJzmJkk/WMOsxwAA/Spo2x+c4x1TE1fsU3T73HHtJlDrODtd9S1WGxULcZunQDZELNWd2Uh6ecZ0bcQ9eQL4n0G9r1UwuQ5XljztlL0dOaf1zTL2LnXsm34s5c2X2QAAAAA="
  },
  {
    "order": 46,
    "slug": "team-46",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdMoM3WDaH3v6Tc8/Hu0lgANzR97oX3ARAR4nB4qPbQsnZ5FbY1sNeAlKZNHjbBEVOfwnqsUf6hzY8Qjs2zqh942Ani+wjlt7d/SfwGtKNQ6vpJn0I/8Q09ybAAAA="
  }
];
