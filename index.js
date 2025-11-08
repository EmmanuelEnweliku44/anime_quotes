import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));

const images = [
            "/images/Poster1.jpg",
            "/images/Poster2.jpg",
            "/images/Poster3.jpg",
            "/images/Poster4.jpg",
            "/images/Poster5.jpg",
            "/images/Poster6.webp",
            "/images/Poster7.webp",
            "/images/Poster8.webp",
            "/images/Poster9.png",
            "/images/Poster10.webp",
            "/images/Poster11.jpg"
        ];

app.get("/", async (req, res) => {
    /*
        result = {
            data: {                // 👈 axios layer
                status: "success",
                data: {              // 👈 API’s own "data"
                content: "Quote text",
                anime: { name: "Naruto" },
                character: { name: "Kakashi" }
                }
            },
            status: 200,
            headers: { … }
        }
    */
    try{
        const result = await axios.get("https://api.animechan.io/v1/quotes/random");
        const random = images[Math.floor(Math.random() * images.length)]; // Pick a random image from the array of images

        res.render("index.ejs", {
            quote: result.data.data.content,
            character: result.data.data.character.name,
            anime: result.data.data.anime.name, // For result.data.data.anime.name, First .data → unwraps Axios’ response body. Second .data → unwraps Animechan’s inner object that contains the actual quote.
            image: random // Passes a random image
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).send("Internal server error");
    }
});

app.post("/submit", async (req, res) => {
    res.redirect("/"); // Use redirect to reload the page and get a new random quote
});

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});

// Note: Use ctrl C to stop a server that's running

// Always use npm init -y, to install a package.json
// Then npm i, to install all the dependencies. 

// Note: U might need to use npm i express axios, to install express and axios. If npm i doesn't successfully install all of it
