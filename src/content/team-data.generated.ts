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
    "slug": "alex-mitri-v2",
    "name": "Alex Mitri",
    "role": "CEO & Founder",
    "color": true,
    "width": 1280,
    "height": 1600,
    "blurDataURL": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JbAC2yCIKTnAqdFOKssAA/mZ7iXznn6wchc8K03AHqNoAyX0/IBOrqFfvEwKDr0G6oXEauS2YT2OiUk75uV4L9xqoulTdMe0Q3hDRst7DTpmRMcUj6EXWX52T0s+3kiDOJRbS7xE30gjx01V9bCVjLVxfZd28R5YXQrh2VBhHpduNbDbJJQAA"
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
    "role": "Sales & Operations",
    "color": false,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAABQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaQAANGKCt5pFUAD7nJlNCjEId3NwtWYvEQAgekOHzCT24jzJL+5wGAEgQFPAxBeWOWCpFeWY6+QX7305WNkTUGwt210VpFbANA8z+2Uyn9X/y+3vKOYHC/FFeufN3bTDw+3aSUwAAA=="
  },
  {
    "order": 8,
    "slug": "augusto-carna",
    "name": "Augusto Carna",
    "role": "Operations Manager",
    "color": true,
    "width": 946,
    "height": 1183,
    "blurDataURL": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAABQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUGZjCUcasmAuVghxvL6AAP5A+oQ72JFGId2TJUb61/HURnNCKbFm0nolFA+8zBb8IbKQf0ki+e1t+YrxYpSMnrR60EoN75Vh0xciWnP4NS2ZXnWNjNFzLW+q9Vf7yaph6Zj9/iwYGHSGYNcwUFBQCvLEgAA="
  },
  {
    "order": 9,
    "slug": "tomas-tagliaferri",
    "name": "Tomas Tagliaferri",
    "role": "Logistics",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdAB9YZkLpL1UgEOwAyTXe7ZxRIhAQP2g/t4hlW30noLDeC6nGKNMlTjfUeQiD/9Yapf25R0c6C7UntNUs1IZWR7x9sD46ZYWyMBF/P6e2L7vMA63XPUNweHZv+cxU08ryEAA="
  },
  {
    "order": 10,
    "slug": "juan-mansilla-v2",
    "name": "Juan Mansilla",
    "role": "Host & House Manager Los Chañares",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBadBArqyQmb+4Ttq7aD96AA+djw0dBwEQPRbfm9Bn9zx6HxtSOm4V9SHBMDeK3C+uz+WwuOl9LdURnP23iw4kGB4a7godvLhsTkYL+nCIrwF8DEdtDDku24TntJbkmPjc0JiL4gQhgA"
  },
  {
    "order": 11,
    "slug": "tomas-ciprian",
    "name": "Tomas Ciprian",
    "role": "Host & House Manager Posta del Norte",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgBArzn+F5pEHpRYp7XsAA/iUt4NSLdaTqK+ymklm2H+6fSb0pn5OmqsI345D3wmHma7yCkqBDpL4MJ0HSyiFqW70OzNzYC30UWjL6lsMO7o5Q8Q2/S3J/QN89Kvj5fyoAAAA="
  },
  {
    "order": 12,
    "slug": "raul-grigolato",
    "name": "Raul Grigolato",
    "role": "Chef",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdAYwmpo1XLYCHbuUus44AAOmQcqJ2+HYYrmYZAQkCrbbE9kqjH+8vbg0jukNCgSGHaWwigBrt7KJYcl7UXbdjkf7XrDbyTxYOFEr2on38kb9XPM225vO5QlZ7XAAAAA=="
  },
  {
    "order": 13,
    "slug": "cristian-zabala",
    "name": "Cristian Zabala",
    "role": "Chef",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JZAAD5XILkM1wgpvd9QFpAAD+6IPJhvodpnsWvKVsjiZ1LktTEIl5R83T/SXMXT8MFNKDh1bI/225JcmOy63D/sDukfvrLKXpKBzGsB1lBv3ZTockplE5J2Hre7FCI4ruMRl47Rq2sf/d0mPeR7o0n7stWEAA"
  },
  {
    "order": 14,
    "slug": "mariel-casas",
    "name": "Mariel Casas",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBdgBDfBzLsKj53gW0DwOAD+5xoboD4IJsrCXdMaN5c+jA8r2uoCqAqzgNAozLq9oXSwooLahfybj87HMPEpRJfBSLchS0GqEbpU9Bobh4W2ERQgu/zlCYXDfdWJnWtwjYt0QAA="
  },
  {
    "order": 15,
    "slug": "natalia-ribulgo",
    "name": "Natalia Ribulgo",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JZACw7CL4GDrwW4jHnM/AANtwmy77OmYIORrFs0T5LbT8Le3QkEQnqR2BM76oE/YLKeoqWLAcc4kIdcLUO193ARVv2ErxKk/SUS5PRUYjssQRrHE+ahbFyJvwzeB2tTdAAA=="
  },
  {
    "order": 16,
    "slug": "alicia-etchenique",
    "name": "Alicia Etchenique",
    "role": "Cook",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAACwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaAAAW9YaGkHPy9qHQAD+3ujk83Ur3EhjyzfxdY55lVltHk+ELAPAb6LFSllpVesTQB4L6McuyE2OA/kQOew2AoCrKuRi8x8VYiskpbRusulikRmoI6X+CGdXnKZFfHFgAA=="
  },
  {
    "order": 17,
    "slug": "natalia-cejas",
    "name": "Natalia Cejas",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdABnzo1G7MwL6PioOAADuiy5myKniCvuhpc3HBP3mipxi6tSRblApbkzDgAGDdieEQWvgWR8pJOP/j6szLTnXZ2xSliae23F5rdEdk0MvLqMkmhSpQ+mX7ZqETiAAAA=="
  },
  {
    "order": 18,
    "slug": "natalia-castillo",
    "name": "Natalia Castillo",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAnZEnqfJNxT/AADMSHsbFVNrMYnSotpQ7idakQ/j/24mDai5Za6scx79Zjkq6vavkRr2dJGqnztUp+Iag00oG0BxHnoWulduKq7peBoGGeDFR9RNUDqzwkZqK/pwzSy9oKarrcUwLAA="
  },
  {
    "order": 19,
    "slug": "noelia-castro",
    "name": "Noelia Castro",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBadAibnTNGITKsjkAAA6Rv7vDuRuE55zlyC7zXTJ5FHzf9dkvXrq3k+Kc6+wLPggEZUtTzxQxJGbFYjqb6O37/Zu57cn7kQjIGWEgxzO0sBbSPztS/Winx2uFxP8NbZ+lWktW9rMbgV/AAAAA=="
  },
  {
    "order": 20,
    "slug": "mariana-ferreyra",
    "name": "Mariana Ferreyra",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUABEXMEP/CmMqazAAPtg0/l5dPGQRCS7GVR1u5zFeXOffop+PdBohcGoF8F7YUx2klhI+bV1Ee95jpzD6iKmNkcRBnNOcOiLspiYB0OhByvtTivH+hRWGqYV+5+3ZnFQAAA="
  },
  {
    "order": 21,
    "slug": "lorena-cejas",
    "name": "Lorena Cejas",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOkJ3A6ngypBg5tQwkAAMkTU+jCkOA3b5YrUd/4KRAxyKvReTnan/8mAknJm+T5H2yXnRPDvhso65SGRtvAreqBqhQ5+HypgdmIFxpFpjMQR7+8bUhf7MWH9Hr/OAAAAA=="
  },
  {
    "order": 22,
    "slug": "yamila-tatara",
    "name": "Yamila Tatara",
    "role": "Housekeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBahET4KwDprczBla4WAAMuXDTQGzQu643IbqjD7t72DQhZ4hD8rtPkYPDCvPco+cUGu5NemZ6P6238ffB7L3n7Oll8k6aI5Be6QYoy+bmVj1LQr9+EH7XBZTxNAhmuzXF+DZw/euI7TE0AAAA=="
  },
  {
    "order": 23,
    "slug": "hugo-mansilla",
    "name": "Hugo Mansilla",
    "role": "Head Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdHyAANNwFeEKersnMSAD9mXvHhYYpFIgYGb71RW5ya8IjUiCutQEwWsBEHweopayJDplVgmhr6jFBqO1tOlK/xLims4lGrkA/KAHjPTPg0OYgAA=="
  },
  {
    "order": 24,
    "slug": "ruben-rivarola",
    "name": "Ruben Rivarola",
    "role": "Head Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwC06ywBSi3yjM8B+VNVAAD9RYPXGhu6i6abXD2tWMzgsLufzytQ+2Z5XByciH8oSRK4BEbp5QK/ZAa3joZhCYl+ApXGFgKnxgn/ZxbP3mzBV6DYo+AA"
  },
  {
    "order": 25,
    "slug": "gonzalo-fuentes",
    "name": "Gonzalo Fuentes",
    "role": "Field Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JaACdOUAAiuXXyc/HTGvIANtsmpkMo4b5jKgO3QKR0tJyolcZz0TY+IAGHWldDcWFpWnlolZQlKZwSRmZ946oiowEZGhUgv7uyXaxnvJnfhMoIO2uuSsIbzbdGEGaZGNxAAAA"
  },
  {
    "order": 26,
    "slug": "jose-prado",
    "name": "Jose Prado",
    "role": "Field Guide",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOi//8/A3QABDQmMfAoECq5AACuD/nmTNDRnEuXtFHBfnlsz93pRmd0hk/SXcYLuQrmzT/oMxFXcMDXB/lo9DZhqHIdx2mdgJTvIfu/dKJ03SEZ6NQdMtH3gY2DThlZvyj2hTQuTFy8kQAAAA=="
  },
  {
    "order": 27,
    "slug": "ricardo-fernandez",
    "name": "Ricardo Fernández",
    "role": "Groundkeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JbAB3AARHgmfzTZQGclgA/rIwG9SUFcwgg5SYuqeOatQf0PiU42qSysIr6nbyySgQZNH/zE+CTFJVZFg0B2Auygd91avVMB6jOj9eJMpW9Mg1B4T0bff4fq0u1gAA"
  },
  {
    "order": 28,
    "slug": "gustavo-moyano",
    "name": "Gustavo Moyano",
    "role": "Groundkeeper",
    "color": true,
    "width": 720,
    "height": 900,
    "blurDataURL": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwC06CHf/Hv25KkyNWdDI4AA/up5o54L/ZQHTpfoEPw8cmofQA3qqtBBtZoG3WgC/bBEEe0LiOXmizOJ2ZLsMgu44cikiThWPVBc4DIk5ZCjhO78x7NMShrqVDa+WW4tinFIlb6DS2TsMAA="
  },
  {
    "order": 29,
    "slug": "matias-mansilla",
    "name": "Matias Mansilla",
    "role": "Groundkeeper",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAACQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAv0oiVVhyLBgAP0cyKQhc47rYqITc1+GMVSW8PZYSDc2Wu23b9cAJGMFz3V65pzObViAdjR2n54mHoqLN0EJIhHtujI/9cn+9kAhXxPgDWnG+nz+2VblD55J+jKP5w38wKAAAA=="
  },
  {
    "order": 30,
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
    "blurDataURL": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOkJ8WAAHuLT7UTigP7AADzxpTXkrla6+GGPrSyWhHzPKAYFFmiC0gaNcOOd36f2W6h053Q6FtnW4hSpw5I//d3kdDW67eB9t64gGy45FlNmfKoinuCoaAAAA=="
  },
  {
    "order": 34,
    "slug": "team-34",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUAA0SBRLQOnySfFkAPxew26YB2lTain8MhMSR1WX/NftsMtPTyhwgMovWgzFy/v7u1B8T8pXiwer0Jv2wTn6eO7QzON2yFEIOa55JswO6eTaTTk55R1AFWu25sjj/pCm4Tcz4HgGDUAAAA=="
  },
  {
    "order": 35,
    "slug": "team-35",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAuDanuOeP2Ff+gAA/ldyclC1UdkiHZI+llhNSmTLiebtaleYIsT1n3vvde5hZufyqjPAIFzuQKnQ18npm9MD6iR9L54OYsQfVJI3Wf7jFxG3Zh9rmTF8cT7jjtceSjqRjdblGeCHUZzxEBen/LDgAA=="
  },
  {
    "order": 36,
    "slug": "team-36",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUABRhb/XGQxe7cAA27hNZTp/unbtrEiizFuMj32BSdi083FHXBRePPf6AoLcCTq3Na/yNbEwZgS51ndbhhNeEhs1trJwAA=="
  },
  {
    "order": 37,
    "slug": "team-37",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdABD3NIBa9prTeAAAyuDmZTF7w7XNFFoF6dkTm00xZkzkPH2uyKEDAMZSODCfht+YRCIca3sMvj4GsJH4bPPTzF8mrB7kVFTFNYjT/gAA"
  },
  {
    "order": 38,
    "slug": "team-38",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwC06BGR7fWTAAD6bzXf5xJPIn1ZV7thzjgoo3OPD6E6PQIKWkbi9b5hYqWgGRQX8lATOytR2o4ABrExYR/CJbI9gxx8L8xvEr4PQzHLTBAQJoAAAA=="
  },
  {
    "order": 39,
    "slug": "team-39",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JbACdMoN4AeYBqAADkFAYWF5gcKZ/FeAA/R+SrzXJq2UWBTTLqQEFK74Nn3CufXeC+JNgoDsbSLpnlv85GYzlUq/TmRjGLAVZEfj0RbPqJXqNneC4XtWNvF/6jX+D1v3lL9Vt3qw2pUhr4FCvFnAA"
  },
  {
    "order": 40,
    "slug": "team-40",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAADQAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JYwBV0ALZixGuRQpMhGAA8v8EXjpU8dVW7InY8zWn8CDM/e7ppiSx1MJk9HRiO7wN6piwzW8LnxdYQeT5PAejatsQyBa9TuMDwDwcULW5CaTO3sWwGgzAegz0tUaydahijYNNZYPSAAAA"
  },
  {
    "order": 41,
    "slug": "team-41",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdISADip8hNRSKQjs5UAC7GvxSkDifY9MXh1K/F8IZE3Q6UfFyIMtFpcc0PuYc9D69+KzWpE+LacIV93tk/lzwvfgIv3NXeQg/eyEeUpn9U7Yj8gAA"
  },
  {
    "order": 42,
    "slug": "team-42",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAADwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOmUABk6cLs20SosA3UAPHmfgyuWLaypKJb1ONvTOU5YgOIl8hrBNzRPOYqXvoBFCQWp44xyrw9suIvCL/IMFiOB/V0QyqhMcJ2hJj/5S6At4htjkPQccrERVsyImZ4yr7GorxmtcV8bqiRC8HlG60FuAAA"
  },
  {
    "order": 43,
    "slug": "team-43",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JQBWEERhQ6Bam5a85D8xr6SAAyemKjECepsjUK02BNGRPOBOozDLCyY7KRA+y17Yo5Qo5OlaAVFaVfuPqm70pJAGUqAradZnXCcUQI5EspdtuxQWGZykQqGGdjbol7+gVlg9IAAA="
  },
  {
    "order": 44,
    "slug": "team-44",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAABwAwCdASoQABQAPu1iqU2ppaOiMAgBMB2JQBOgAeDHOKv+xKAA9X6WooyALQfXfVbu2Bp+Sd7+3/GEtLBQgyioBgFEIhF19EIPI2Sj07m0fsa+bTaw90YU3HxZk8eeB1caBmhMY4XK4W9JkiW55MfG659uL1SSy9y71/V0/yXXaAAA"
  },
  {
    "order": 45,
    "slug": "team-45",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACQBACdASoQABQAPu1iqU2ppaOiMAgBMB2JagCdMoJYBFgAEJ1ttOZm7RPYGFgA/Spo2x+c4x1TE1fsU3T73P0/b2bxDJYdxvhHp9gcLb9pSso2wFs36ezo2wF9DLre89Hjad7Ncyz37sxk7SP6gDuaqAO5xB7rDEb+yb5HYMubL7IAAAA="
  },
  {
    "order": 46,
    "slug": "team-46",
    "name": "",
    "role": "Field Team",
    "color": true,
    "width": 960,
    "height": 1200,
    "blurDataURL": "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwBACdASoQABQAPu1iqU2ppaOiMAgBMB2JYwCdMoACc/u/71xYdkzo1uAA3NH3uhfcBEBHicHio9tCydnkVtjWw14CUpk0eNsERU5/CeqxkQXWWXaK0LcauZ9qd0My5bhLH/GepiybH+HeEUCeDJEzfcppNgAA"
  }
];
