export let allImagesProperties = [
      {
            url: `image_1a`, src: `image_1b`,
            points: ["2025", "U/A 16+", "Movie", "Action"],
      },
      {
            url: `image_2a`, src: `image_2b`,
            points: ["2025", "U/A 16+", "Movie", "Action"],
      },
      {
            url: `image_3a`, src: `image_3b`,
            points: ["2025", "U/A 16+", "Movie", "Dramas"],
      },
      {
            url: `image_4a`, src: `image_4b`,
            points: ["2025", "U/A 16+", "Movie", "Action", "Dramas"],
      },
      {
            url: `image_5a`, src: `image_5b`,
            points: ["2025", "U/A 16+", "Movie", "Thrillers", "Dramas"],
      },
      {
            url: `image_6a`, src: `image_6b`,
            points: ["2025", "U/A 13+", "Movie", "Comedies", "Romance", "Dramas"],
      },
      {
            url: `image_7a`, src: `image_7b`,
            points: ["2025", "A", "Movie", "Thrillers", "Dramas"],
      },
      {
            url: `image_8a`, src: `image_8b`,
            points: ["2025", "U/A 16+", "Movie", "Dramas"],
      },
      {
            url: `image_9a`, src: `image_9b`,
            points: ["2025", "U/A 13+", "Movie", "Romance", "Dramas"],
      },
      {
            url: `image_10a`, src: `image_10b`,
            points: ["2025", "U/A 16+", "Movie", "Action"],
      }
];

export function generateKeyPoints(keyPointsArray) {

      return keyPointsArray.map((keyPoint, index) => {
            if(index == 0) return `<li class="key-point-item"> ${keyPoint}</li>`;
            else return `<li class="key-point-item"><span class="dot">•</span> ${keyPoint}</li>`;
      }).join("");

}