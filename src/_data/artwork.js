const path = require("path");
const Image = require("@11ty/eleventy-img");

// Gallery thumbnails are served from srcset; the widest output doubles as the lightbox image.
const WIDTHS = [600, 1200, 2000];
const COLUMN_COUNT = 3;

// Assigns desktop columns at build time so the page paints in its final layout: first row left to right, then shortest column, with an incomplete last row placed from the left.
function assignColumns(items) {
  const heights = new Array(COLUMN_COUNT).fill(0);
  const tailCount = items.length > COLUMN_COUNT ? items.length % COLUMN_COUNT : 0;
  const mainCount = items.length - tailCount;
  return items.map(function (item, index) {
    let column;
    if (index < COLUMN_COUNT) {
      column = index;
    } else if (index < mainCount) {
      column = heights.indexOf(Math.min.apply(null, heights));
    } else {
      column = index - mainCount;
    }
    heights[column] += item.height / item.width;
    return column;
  });
}

// Order here drives gallery column placement (see art.njk); dimensions are physical cm, not the pixel width/height below.
const catalogue = [
  {
    id: "artwork-12",
    src: "/images/art/artwork-12.png",
    width: 1795,
    height: 1765,
    title: "Self portrait (clown)",
    medium: "Oil on canvas",
    dimensions: "165 x 165 cm",
  },
  {
    id: "artwork-01",
    src: "/images/art/artwork-01.png",
    width: 1254,
    height: 1254,
    title: "Falling on deaf ears",
    medium: "Oil on canvas",
    dimensions: "165 x 165 cm",
  },
  {
    id: "artwork-02",
    src: "/images/art/artwork-02.png",
    width: 1785,
    height: 1779,
    title: "Self portrait as Adam Cullen",
    medium: "Oil on canvas",
    dimensions: "165 x 165 cm",
  },
  {
    id: "artwork-05",
    src: "/images/art/artwork-05.jpg",
    width: 1756,
    height: 1723,
    title: "Timmy McVeigh",
    medium: "Oil on canvas",
    dimensions: "165 x 165 cm",
  },
  {
    id: "artwork-04",
    src: "/images/art/artwork-04.jpg",
    width: 1848,
    height: 1852,
    title: "Gym boy",
    medium: "Oil on canvas",
    dimensions: "165 x 165 cm",
  },
  {
    id: "artwork-07",
    src: "/images/art/artwork-07.jpg",
    width: 1113,
    height: 1059,
    title: "Tricky kid",
    medium: "Oil on canvas",
    dimensions: "165 x 165 cm",
  },
  {
    id: "artwork-06",
    src: "/images/art/artwork-06.jpeg",
    width: 896,
    height: 1195,
    title: "Smart Ass",
    medium: "Oil, acrylic on canvas and linen",
    dimensions: "130 x 170 cm",
  },

  {
    id: "artwork-08",
    src: "/images/art/artwork-08.jpg",
    width: 1114,
    height: 1481,
    title: "Untitled",
    medium: "Monotype on paper",
    dimensions: "35 x 23 cm",
  },
  {
    id: "artwork-09",
    src: "/images/art/artwork-09.jpg",
    width: 1489,
    height: 2048,
    title: "Francis Bacon after Brett Whiteley",
    medium: "Screenprint on paper",
    dimensions: "50 x 35 cm",
  },
  {
    id: "artwork-10",
    src: "/images/art/artwork-10.jpg",
    width: 1536,
    height: 2048,
    title: "A few 'roos loose",
    medium: "Oil on canvas",
    dimensions: "170 x 220 cm",
  },
  {
    id: "artwork-11",
    src: "/images/art/artwork-11.jpg",
    width: 1536,
    height: 2048,
    title: "Nike",
    medium: "Oil on canvas",
    dimensions: "170 x 220 cm",
  },

  {
    id: "artwork-13",
    src: "/images/art/artwork-13.jpg",
    width: 1362,
    height: 1709,
    title: "Untitled",
    medium: "Oil on canvas",
    dimensions: "180 x 220 cm",
  },
  {
    id: "artwork-03",
    src: "/images/art/artwork-03.jpeg",
    width: 1640,
    height: 2048,
    title: "Tony",
    medium: "Oil on canvas",
    dimensions: "80 x 120 cm",
  },
];

module.exports = async function () {
  const columns = assignColumns(catalogue);
  return Promise.all(
    catalogue.map(async function (item, index) {
      const metadata = await Image(path.join(__dirname, "../..", item.src), {
        widths: WIDTHS,
        formats: ["webp"],
        outputDir: "_site/images/art/sized/",
        urlPath: "/images/art/sized/",
      });
      const sizes = metadata.webp;
      const largest = sizes[sizes.length - 1];
      return Object.assign({}, item, {
        index: index,
        column: columns[index],
        alt: item.title + " artwork",
        metaLine: [item.medium, item.dimensions].filter(Boolean).join(", "),
        thumbSrc: sizes[0].url,
        srcset: sizes.map((s) => s.srcset).join(", "),
        fullSrc: largest.url,
      });
    })
  );
};
