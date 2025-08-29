function showInfo(planet) {
  const info = {
    Mercury: `
      Mercury is the closest planet to the Sun. 
      It is the smallest planet in our solar system. 
      A year on Mercury is just 88 Earth days. 
      It has no atmosphere to retain heat. 
      Days are extremely hot and nights are freezing cold. 
      Mercury has no moons or rings.
    `,
    Venus: `
      Venus is the second planet from the Sun. 
      It is sometimes called Earth’s twin because of similar size. 
      Venus has a very thick, toxic atmosphere of carbon dioxide. 
      The surface is hotter than Mercury, around 465°C. 
      It rotates very slowly and in the opposite direction to most planets. 
      Venus has no moons.
    `,
    Earth: `
      Earth is our home planet and the third from the Sun. 
      It is the only known planet with life. 
      About 70% of Earth’s surface is covered by water. 
      Earth has a protective atmosphere with oxygen. 
      It has one natural satellite, the Moon. 
      A year on Earth is 365 days.
    `,
    Moon: `
      The Moon is Earth’s only natural satellite. 
      It is about 1/4 the size of Earth. 
      The same side of the Moon always faces Earth. 
      It affects tides in Earth’s oceans. 
      Humans first landed on the Moon in 1969 (Apollo 11). 
      The Moon has no atmosphere or liquid water.
    `,
    Mars: `
      Mars is the fourth planet from the Sun. 
      It is known as the Red Planet due to its iron-rich soil. 
      Mars has the largest volcano in the solar system (Olympus Mons). 
      It has two small moons: Phobos and Deimos. 
      Scientists believe Mars once had liquid water. 
      It is a key target for future human exploration.
    `,
    Jupiter: `
      Jupiter is the fifth and largest planet in our solar system. 
      It is a gas giant mostly made of hydrogen and helium. 
      Jupiter has a strong magnetic field. 
      The Great Red Spot is a giant storm lasting centuries. 
      It has at least 79 moons, including Ganymede (largest moon). 
      A day on Jupiter lasts just 10 hours.
    `,
    Saturn: `
      Saturn is the sixth planet from the Sun. 
      It is well known for its beautiful ring system. 
      Like Jupiter, it is a gas giant made mostly of hydrogen and helium. 
      Saturn has more than 80 moons, including Titan. 
      Titan has lakes of liquid methane and a thick atmosphere. 
      Saturn is the least dense planet — it could float in water!
    `,
    Uranus: `
      Uranus is the seventh planet from the Sun. 
      It is an ice giant with a blue-green color due to methane gas. 
      Uniquely, Uranus rotates on its side. 
      It has faint rings and 27 known moons. 
      Temperatures can drop as low as -224°C. 
      A year on Uranus is 84 Earth years.
    `,
    Neptune: `
      Neptune is the eighth and farthest planet from the Sun. 
      It is a cold, windy ice giant. 
      Neptune has supersonic winds, the fastest in the solar system. 
      It has a deep blue color due to methane in its atmosphere. 
      Neptune has 14 known moons, including Triton. 
      A year on Neptune lasts 165 Earth years.
    `
  };

  const infoBox = document.getElementById("planet-info");
  infoBox.innerHTML = `<h2>${planet}</h2><p>${info[planet] || "Information not available."}</p>`;
}
