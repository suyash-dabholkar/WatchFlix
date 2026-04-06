/* ============================================
   Movie Database - Suyash | 24BCE2189
   30 Movies & Anime with TMDB poster URLs
   ============================================ */

const TMDB_IMG_Suyash = "https://image.tmdb.org/t/p/w500";

export const premiumGenres_24BCE2189 = ["Sci-Fi", "Mystery", "Music"];
export const freeGenres_Suyash = ["Action", "Drama", "Comedy", "Thriller", "Fantasy", "Adventure", "Crime", "Anime"];

const movieDatabase_24BCE2189 = [
  {
    id: 1, title: "Inception", year: 2010, rating: 8.8,
    genre: ["Sci-Fi", "Action", "Thriller"], type: "movie",
    emoji: "🌀", color: "#1a3a5c",
    poster: TMDB_IMG_Suyash + "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdrop: TMDB_IMG_Suyash + "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    description: "A skilled thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into a CEO's mind.",
    director: "Christopher Nolan", runtime: "148 min", premium: true,
    cast: ["Leonardo DiCaprio", "Tom Hardy", "Elliot Page"]
  },
  {
    id: 2, title: "Attack on Titan", year: 2013, rating: 9.0,
    genre: ["Anime", "Action", "Fantasy"], type: "anime",
    emoji: "⚔️", color: "#5c1a1a",
    poster: TMDB_IMG_Suyash + "/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg",
    backdrop: TMDB_IMG_Suyash + "/sHim6U0ANsbzxcmNEpbRPKEATn8.jpg",
    description: "Humanity lives inside cities surrounded by enormous walls due to the Titans, gigantic humanoid creatures who devour humans.",
    director: "Hajime Isayama", runtime: "24 min/ep", premium: false,
    cast: ["Yuki Kaji", "Yui Ishikawa", "Marina Inoue"]
  },
  {
    id: 3, title: "Interstellar", year: 2014, rating: 8.7,
    genre: ["Sci-Fi", "Drama", "Adventure"], type: "movie",
    emoji: "🚀", color: "#1a2a4c",
    poster: TMDB_IMG_Suyash + "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: TMDB_IMG_Suyash + "/xJHokMbljvjADYdit5fK1DVfjko.jpg",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    director: "Christopher Nolan", runtime: "169 min", premium: true,
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"]
  },
  {
    id: 4, title: "Death Note", year: 2006, rating: 9.0,
    genre: ["Anime", "Thriller", "Mystery"], type: "anime",
    emoji: "📓", color: "#2a1a3c",
    poster: TMDB_IMG_Suyash + "/iigTJJMwBWJSTFBnpAg3lYMqcfz.jpg",
    backdrop: TMDB_IMG_Suyash + "/A2t5DBkHDAZjjMjfKkNKgPBEMjx.jpg",
    description: "A high school student discovers a supernatural notebook that grants its user the ability to kill anyone whose name is written in it.",
    director: "Tsugumi Ohba", runtime: "23 min/ep", premium: true,
    cast: ["Mamoru Miyano", "Brad Swaile", "Kappei Yamaguchi"]
  },
  {
    id: 5, title: "The Dark Knight", year: 2008, rating: 9.0,
    genre: ["Action", "Drama", "Crime"], type: "movie",
    emoji: "🦇", color: "#1a1a2e",
    poster: TMDB_IMG_Suyash + "/qJ2tW6WMUDux911BWJBCX1rkqwm.jpg",
    backdrop: TMDB_IMG_Suyash + "/nMKdUUepR0i5zn0y1T4CsSB5ez.jpg",
    description: "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests to fight injustice.",
    director: "Christopher Nolan", runtime: "152 min", premium: false,
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"]
  },
  {
    id: 6, title: "Demon Slayer", year: 2019, rating: 8.7,
    genre: ["Anime", "Action", "Fantasy"], type: "anime",
    emoji: "🔥", color: "#4c1a2a",
    poster: TMDB_IMG_Suyash + "/wrCVHdkBlBWdAUuAg1lDpbhSJEp.jpg",
    backdrop: TMDB_IMG_Suyash + "/6gsDCPxBYnz5ckfCDbZMvU7BSXU.jpg",
    description: "A young boy who becomes a demon slayer after his family is slaughtered and his younger sister is turned into a demon.",
    director: "Koyoharu Gotouge", runtime: "24 min/ep", premium: false,
    cast: ["Natsuki Hanae", "Akari Kito", "Yoshitsugu Matsuoka"]
  },
  {
    id: 7, title: "Pulp Fiction", year: 1994, rating: 8.9,
    genre: ["Crime", "Drama"], type: "movie",
    emoji: "💼", color: "#3c2a1a",
    poster: TMDB_IMG_Suyash + "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    backdrop: TMDB_IMG_Suyash + "/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    director: "Quentin Tarantino", runtime: "154 min", premium: false,
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"]
  },
  {
    id: 8, title: "Spirited Away", year: 2001, rating: 8.6,
    genre: ["Anime", "Fantasy", "Adventure"], type: "anime",
    emoji: "🏯", color: "#1a4c3a",
    poster: TMDB_IMG_Suyash + "/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    backdrop: TMDB_IMG_Suyash + "/6oaL4DP75yABrd5EbC4H2zq3JWS.jpg",
    description: "During her family's move, a young girl enters the world of spirits and must find a way to free herself and her parents.",
    director: "Hayao Miyazaki", runtime: "125 min", premium: false,
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"]
  },
  {
    id: 9, title: "Fight Club", year: 1999, rating: 8.8,
    genre: ["Drama", "Thriller"], type: "movie",
    emoji: "🧼", color: "#3c1a2a",
    poster: TMDB_IMG_Suyash + "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    backdrop: TMDB_IMG_Suyash + "/hZkgoQYus5dXo3H8T7Uef6DNknx.jpg",
    description: "An insomniac office worker and a soap salesman build a global organization to help vent male aggression.",
    director: "David Fincher", runtime: "139 min", premium: false,
    cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"]
  },
  {
    id: 10, title: "Fullmetal Alchemist", year: 2009, rating: 9.1,
    genre: ["Anime", "Action", "Adventure"], type: "anime",
    emoji: "⚗️", color: "#4c3a1a",
    poster: TMDB_IMG_Suyash + "/xKGEvXhRuQYMnJHsaJvQUMOEkXk.jpg",
    backdrop: TMDB_IMG_Suyash + "/asSFQPSAMurbJMVJQ7GxkNeNPiM.jpg",
    description: "Two brothers search for a Philosopher's Stone after an attempt to revive their deceased mother goes wrong.",
    director: "Hiromu Arakawa", runtime: "24 min/ep", premium: false,
    cast: ["Vic Mignogna", "Maxey Whitehead", "Travis Willingham"]
  },
  {
    id: 11, title: "The Matrix", year: 1999, rating: 8.7,
    genre: ["Sci-Fi", "Action"], type: "movie",
    emoji: "💊", color: "#1a3c2a",
    poster: TMDB_IMG_Suyash + "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop: TMDB_IMG_Suyash + "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
    description: "A computer programmer discovers that reality as he knows it is a simulation created by machines to subdue the human population.",
    director: "The Wachowskis", runtime: "136 min", premium: true,
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"]
  },
  {
    id: 12, title: "One Punch Man", year: 2015, rating: 8.7,
    genre: ["Anime", "Action", "Comedy"], type: "anime",
    emoji: "👊", color: "#4c4c1a",
    poster: TMDB_IMG_Suyash + "/iE3s0lG5QVdEHOEZnoAxjmMtvne.jpg",
    backdrop: TMDB_IMG_Suyash + "/4bT7VnfEp53KJcQNKyJjbNsDIJj.jpg",
    description: "The story of a superhero who can defeat any opponent with a single punch but seeks to find a worthy adversary.",
    director: "ONE", runtime: "24 min/ep", premium: false,
    cast: ["Makoto Furukawa", "Kaito Ishikawa", "Yuki Kaji"]
  },
  {
    id: 13, title: "Parasite", year: 2019, rating: 8.5,
    genre: ["Thriller", "Drama", "Comedy"], type: "movie",
    emoji: "🪨", color: "#2a3c1a",
    poster: TMDB_IMG_Suyash + "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdrop: TMDB_IMG_Suyash + "/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    description: "Greed and class discrimination threaten the symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    director: "Bong Joon-ho", runtime: "132 min", premium: false,
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"]
  },
  {
    id: 14, title: "Jujutsu Kaisen", year: 2020, rating: 8.6,
    genre: ["Anime", "Action", "Fantasy"], type: "anime",
    emoji: "👁️", color: "#3c1a4c",
    poster: TMDB_IMG_Suyash + "/hFWP5HkbVEe40hrXgtCeQxoccHE.jpg",
    backdrop: TMDB_IMG_Suyash + "/zTxHf9iIOCqRbxvl8W5QYKrsMLq.jpg",
    description: "A boy swallows a cursed talisman and becomes host to a powerful curse. He enrolls in a school of sorcerers to find a way to control it.",
    director: "Gege Akutami", runtime: "24 min/ep", premium: false,
    cast: ["Junya Enoki", "Yuichi Nakamura", "Asami Seto"]
  },
  {
    id: 15, title: "Whiplash", year: 2014, rating: 8.5,
    genre: ["Drama", "Music"], type: "movie",
    emoji: "🥁", color: "#3c2a2a",
    poster: TMDB_IMG_Suyash + "/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    backdrop: TMDB_IMG_Suyash + "/6bbZ6XyvgfjhQwbplnUh1LSj1ky.jpg",
    description: "A promising young drummer enrolls at a cutthroat music conservatory where his dreams of greatness are mentored by a ruthless instructor.",
    director: "Damien Chazelle", runtime: "106 min", premium: true,
    cast: ["Miles Teller", "J.K. Simmons", "Melissa Benoist"]
  },
  {
    id: 16, title: "Steins;Gate", year: 2011, rating: 9.1,
    genre: ["Anime", "Sci-Fi", "Thriller"], type: "anime",
    emoji: "⏰", color: "#1a2a3c",
    poster: TMDB_IMG_Suyash + "/jLFxOEiVBwVfna4UG5iT6sNdEYp.jpg",
    backdrop: TMDB_IMG_Suyash + "/fyYjHUaxQ7GmGiPDjXfpgBaQXvH.jpg",
    description: "A self-proclaimed mad scientist discovers a method of time travel and must use it to prevent a dystopian future.",
    director: "Jukki Hanada", runtime: "24 min/ep", premium: true,
    cast: ["Mamoru Miyano", "Asami Imai", "Tomokazu Seki"]
  },
  {
    id: 17, title: "Shawshank Redemption", year: 1994, rating: 9.3,
    genre: ["Drama"], type: "movie",
    emoji: "🔑", color: "#2a2a1a",
    poster: TMDB_IMG_Suyash + "/9cjIGRQL1ViPJHMFtU6x9HZGhZt.jpg",
    backdrop: TMDB_IMG_Suyash + "/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    description: "A banker convicted of uxoricide forms a friendship over several years with a fellow prisoner and finds solace through acts of decency.",
    director: "Frank Darabont", runtime: "142 min", premium: false,
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"]
  },
  {
    id: 18, title: "Mob Psycho 100", year: 2016, rating: 8.6,
    genre: ["Anime", "Action", "Comedy"], type: "anime",
    emoji: "💯", color: "#4c1a4c",
    poster: TMDB_IMG_Suyash + "/vHdVU0HplsSodMGaHJnKwTZmFGC.jpg",
    backdrop: TMDB_IMG_Suyash + "/5C7YMjS1bLENMqMffAXGMaPemrc.jpg",
    description: "A psychic middle school boy tries to live a normal life and keep his growing powers under control.",
    director: "ONE", runtime: "24 min/ep", premium: false,
    cast: ["Setsuo Ito", "Takahiro Sakurai", "Akio Otsuka"]
  },
  {
    id: 19, title: "Oppenheimer", year: 2023, rating: 8.5,
    genre: ["Drama", "Thriller"], type: "movie",
    emoji: "💣", color: "#3c3c1a",
    poster: TMDB_IMG_Suyash + "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: TMDB_IMG_Suyash + "/nb3xI8XI3w4pMVZ38VijbsyBqP4.jpg",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    director: "Christopher Nolan", runtime: "180 min", premium: false,
    cast: ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr."]
  },
  {
    id: 20, title: "Vinland Saga", year: 2019, rating: 8.8,
    genre: ["Anime", "Action", "Adventure"], type: "anime",
    emoji: "🗡️", color: "#1a3c3c",
    poster: TMDB_IMG_Suyash + "/jkSmVCaEqMmQOmwMFMZJASVfwiZ.jpg",
    backdrop: TMDB_IMG_Suyash + "/5LSgoWklruDRbVj3GfWlRQW4NhG.jpg",
    description: "Thorfinn pursues a journey to become a true warrior and find the legendary paradise known as Vinland.",
    director: "Makoto Yukimura", runtime: "24 min/ep", premium: false,
    cast: ["Yuto Uemura", "Naoya Uchida", "Shin-ichiro Miki"]
  },
  {
    id: 21, title: "Your Name", year: 2016, rating: 8.4,
    genre: ["Anime", "Drama", "Fantasy"], type: "anime",
    emoji: "🌠", color: "#1a2a5c",
    poster: TMDB_IMG_Suyash + "/q719jXXEzOoYaps6babgKnONONX.jpg",
    backdrop: TMDB_IMG_Suyash + "/dIWwZW7dJJtqC6CgWzYkNVKIUm2.jpg",
    description: "Two teenagers share a profound, magical connection upon discovering they are swapping bodies.",
    director: "Makoto Shinkai", runtime: "106 min", premium: false,
    cast: ["Ryunosuke Kamiki", "Mone Kamishiraishi"]
  },
  {
    id: 22, title: "The Godfather", year: 1972, rating: 9.2,
    genre: ["Crime", "Drama"], type: "movie",
    emoji: "🎩", color: "#2a1a0a",
    poster: TMDB_IMG_Suyash + "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    backdrop: TMDB_IMG_Suyash + "/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
    director: "Francis Ford Coppola", runtime: "175 min", premium: false,
    cast: ["Marlon Brando", "Al Pacino", "James Caan"]
  },
  {
    id: 23, title: "Cowboy Bebop", year: 1998, rating: 8.9,
    genre: ["Anime", "Sci-Fi", "Action"], type: "anime",
    emoji: "🚀", color: "#3c1a3c",
    poster: TMDB_IMG_Suyash + "/yY7wUNad2rLBMVx79MHFxSGRRhB.jpg",
    backdrop: TMDB_IMG_Suyash + "/AmPnWAiv5Fy6DyeGOTT0M0wTXc2.jpg",
    description: "The futuristic misadventures and tragedies of an easygoing bounty hunter and his partners across the solar system.",
    director: "Shinichiro Watanabe", runtime: "25 min/ep", premium: true,
    cast: ["Koichi Yamadera", "Unshō Ishizuka", "Megumi Hayashibara"]
  },
  {
    id: 24, title: "Dune", year: 2021, rating: 8.0,
    genre: ["Sci-Fi", "Adventure", "Drama"], type: "movie",
    emoji: "🏜️", color: "#4c3a1a",
    poster: TMDB_IMG_Suyash + "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    backdrop: TMDB_IMG_Suyash + "/lzWHmYdfeFiMIY4JaMmtR7GEli3.jpg",
    description: "Paul Atreides must travel to the most dangerous planet in the universe to ensure the future of his family and his people.",
    director: "Denis Villeneuve", runtime: "155 min", premium: true,
    cast: ["Timothée Chalamet", "Zendaya", "Oscar Isaac"]
  },
  {
    id: 25, title: "Hunter x Hunter", year: 2011, rating: 9.0,
    genre: ["Anime", "Action", "Adventure"], type: "anime",
    emoji: "🎯", color: "#1a4c1a",
    poster: TMDB_IMG_Suyash + "/pHafu5q2MVcHnhcuGl2Dd5WUYgB.jpg",
    backdrop: TMDB_IMG_Suyash + "/bOFgmRT4WlNhyJLb9TjRPPbGj0T.jpg",
    description: "Gon Freecss aspires to become a Hunter, an exceptional being capable of greatness.",
    director: "Yoshihiro Togashi", runtime: "23 min/ep", premium: false,
    cast: ["Megumi Han", "Mariya Ise", "Issei Futamata"]
  },
  {
    id: 26, title: "Blade Runner 2049", year: 2017, rating: 8.0,
    genre: ["Sci-Fi", "Drama", "Mystery"], type: "movie",
    emoji: "🌃", color: "#1a2a3c",
    poster: TMDB_IMG_Suyash + "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    backdrop: TMDB_IMG_Suyash + "/ilRyazdMJwN05exqhwK4tMKBYZs.jpg",
    description: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.",
    director: "Denis Villeneuve", runtime: "164 min", premium: true,
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"]
  },
  {
    id: 27, title: "Neon Genesis Evangelion", year: 1995, rating: 8.5,
    genre: ["Anime", "Sci-Fi", "Drama"], type: "anime",
    emoji: "🤖", color: "#2a1a4c",
    poster: TMDB_IMG_Suyash + "/ockFMqEBFBkSm3MbEcCxaVBb0V7.jpg",
    backdrop: TMDB_IMG_Suyash + "/c6CZ2eLRKLMn91GzHqBWjlzOj6k.jpg",
    description: "Teenagers pilot giant bio-machines called Evangelions to protect humanity from mysterious beings called Angels.",
    director: "Hideaki Anno", runtime: "24 min/ep", premium: true,
    cast: ["Megumi Ogata", "Kotono Mitsuishi", "Megumi Hayashibara"]
  },
  {
    id: 28, title: "Django Unchained", year: 2012, rating: 8.4,
    genre: ["Action", "Drama", "Crime"], type: "movie",
    emoji: "🤠", color: "#4c2a0a",
    poster: TMDB_IMG_Suyash + "/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg",
    backdrop: TMDB_IMG_Suyash + "/2oZklIzUbvZXXzIFzv7Hi68d6xf.jpg",
    description: "With the help of a German bounty-hunter, a freed slave sets out to rescue his wife from a brutal plantation owner.",
    director: "Quentin Tarantino", runtime: "165 min", premium: false,
    cast: ["Jamie Foxx", "Christoph Waltz", "Leonardo DiCaprio"]
  },
  {
    id: 29, title: "Spy x Family", year: 2022, rating: 8.5,
    genre: ["Anime", "Comedy", "Action"], type: "anime",
    emoji: "🕵️", color: "#1a3c1a",
    poster: TMDB_IMG_Suyash + "/3r4LMbUTMHTvfyRBrOONqWasSu3.jpg",
    backdrop: TMDB_IMG_Suyash + "/msAJkb4g7S3OKRaSaFr8WfNMghL.jpg",
    description: "A spy assembles a family for a mission, not knowing his adopted daughter is a telepath and his wife is an assassin.",
    director: "Tatsuya Endo", runtime: "25 min/ep", premium: false,
    cast: ["Takuya Eguchi", "Atsumi Tanezaki", "Saori Hayami"]
  },
  {
    id: 30, title: "The Prestige", year: 2006, rating: 8.5,
    genre: ["Mystery", "Thriller", "Drama"], type: "movie",
    emoji: "🎩", color: "#2a2a3c",
    poster: TMDB_IMG_Suyash + "/tRNlZbgNCNOpLpbPEz5L8G8A0JN.jpg",
    backdrop: TMDB_IMG_Suyash + "/gvZCpRn6ht7phmKbT1GARWQVXHJ.jpg",
    description: "Two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have.",
    director: "Christopher Nolan", runtime: "130 min", premium: true,
    cast: ["Christian Bale", "Hugh Jackman", "Scarlett Johansson"]
  }
];

export default movieDatabase_24BCE2189;
