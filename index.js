const express = require('express')
const app = express();
const port = 2345;
const music = [
    {
        ArtistName: "Bruno Mars",
        TrendingSong: "I Just Might" ,
        Duration: '3:32',
        URL: "https://www.youtube.com/watch?v=mrV8kK5t0V8"
    },
    {
        ArtistName: "Taylor Swift",
        TrendingSong: "Opalite" ,
        Duration: "3:32",
        URL: "https://m.soundcloud.com/martialsimon/taylor-swift-opalite-kasey-berry-x-martial-simon-remix?in=kaseyberrymusic/sets/bops"
    },
    {
        ArtistName: "sombr",
        TrendingSong: "Homewrecker" ,
        Duration: "3:29",
        URL: "https://www.instagram.com/p/DUajrDUFjS1/"
    },
    {
        ArtistName: "Alex Warren",
        TrendingSong: "Fever Dream" ,
        Duration: "3:06",
        URL: "https://store.alexwarrenofficial.com/products/fever-dream-cd?srsltid=AfmBOop7mMaZeCS5SF3ALv0d1gN0164N0p2vtKA3I8aXtQPGsxkKSYGK"
    },
    {
        ArtistName: "Bad Bunny",
        TrendingSong: "DtMF" ,
        Duration: "3:57",
        URL: "https://soundcloud.com/adrielpipomusic/dtmf-album-pack-by-delahouse-adrielpipo"
    },
    {
        ArtistName: "Olivia Dean",
        TrendingSong: "Man I Need" ,
        Duration: "3:04",
        URL: "https://tayowink.bandcamp.com/track/olivia-dean-man-i-need-tayos-vibe"
    },
    {
        ArtistName: "Billie Eilish",
        TrendingSong: "Birds of a Feather" ,
        Duration: "3:30",
        URL: "https://soundcloud.com/veloremusic/billie-eilish-birds-of-a-feather-velore-soundcloud-remix"
    },
    {
        ArtistName: "BlackPink",
        TrendingSong: "Deadline" ,
        Duration: "3:14",
        URL: "https://grazia.sg/fashion/blackpink-deadline-world-tour-2025-fashion-jennie-lisa-jisoo-rose/"
    },
    {
        ArtistName: "Tate McRae",
        TrendingSong: "Tit For Tat" ,
        Duration: "2:22",
        URL: "https://www.rollingstone.com/music/music-news/tate-mcrae-tit-for-tat-single-1235435851/"
    },
    {
        ArtistName: "Noah Kahan",
        TrendingSong: "The Great Divide" ,
        Duration: "5:17",
        URL: "https://www.therecordhub.com/blogs/news/noah-kahan-releases-the-great-divide-announces-new-album"
    },
    {
        ArtistName: "Megan Moroney",
        TrendingSong: "Cloud 9" ,
        Duration: "3:12",
        URL: "https://genius.com/albums/Megan-moroney/Cloud-9"
    },
    {
        ArtistName: "Benson Boone",
        TrendingSong: "Mr Electric Blue" ,
        Duration: "3:10",
        URL: "https://soundcloud.com/thelordss/mr3l3ctrcbl3thlrdssclbrmxbyfllrmxp"
    },
    {
        ArtistName: "Sienna Spiro",
        TrendingSong: "Die On This Hill" ,
        Duration: "2:58",
        URL: "https://www.instagram.com/p/DPoS9l2DEBD/"
    },
    {
        ArtistName: "The Marías",
        TrendingSong: "Sienna" ,
        Duration: "3:44",
        URL: "https://soundcloud.com/melodaxefunding03/sets/oooh-sienna-wouldve-been-cute"
    },
    {
        ArtistName: "Kehlani",
        TrendingSong: "Folded" ,
        Duration: "3:58",
        URL: "https://soundcloud.com/djbastydy/folded-basty-dy-edit-2"
    }
]


app.get('/home', (req, res) =>{
    res.send("Welcome home")
    console.log("Welcome");
})
app.get('/music', (req, res) =>{
    res.send(music)

})
app.listen(port, ()=> {
    console.log(`I am running on port ${port}`); 
    console.log('i love jesus');
    
})