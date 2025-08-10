// Define a Node class for the linked list
class SongNode {
    constructor(song, next = null) {
        this.song = song;
        this.next = next;
    }
}

// Define a Linked List class to manage the playlist
class Playlist {
    constructor() {
        this.head = null;
        this.current = null;
        this.songsArray = []; // Array to manage shuffling
        this.loopMode = false;
        this.shuffleMode = false;
    }

    // Add a song to the playlist
    addSong(song) {
        const newNode = new SongNode(song);
        if (!this.head) {
            this.head = newNode;
            this.current = this.head;
        } else {
            let temp = this.head;
            while (temp.next) {
                temp = temp.next;
            }
            temp.next = newNode;
        }
        this.songsArray.push(song);
    }

    // Move to the next song
    nextSong() {
        if (this.loopMode) {
            return this.current.song; // Repeat the current song
        }

        if (this.shuffleMode) {
            const randomIndex = Math.floor(Math.random() * this.songsArray.length);
            this.current = this.songsArray[randomIndex];
            return this.current;
        }

        if (this.current && this.current.next) {
            this.current = this.current.next;
        } else {
            this.current = this.head; // Loop back to the start
        }
        return this.current.song;
    }

    // Move to the previous song
    prevSong() {
        if (this.current === this.head || !this.head) {
            return null;
        }
        let prev = this.head;
        let temp = this.head.next;
        while (temp && temp !== this.current) {
            prev = temp;
            temp = temp.next;
        }
        this.current = prev;
        return this.current.song;
    }

    // Get the current song
    getCurrentSong() {
        return this.current ? this.current.song : null;
    }

    // Toggle loop mode
    toggleLoop() {
        this.loopMode = !this.loopMode;
    }

    // Toggle shuffle mode
    toggleShuffle() {
        this.shuffleMode = !this.shuffleMode;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const playlist = new Playlist();

    // Adding songs to the playlist
    playlist.addSong({
        name: 'Chellamma',
        artist: 'Anirudh Ravichander, Jonita Gandhi',
        img: "https://pbs.twimg.com/media/FCTABPtVkAYAQnf.jpg:large",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688303336/songs/chellamma.mp3"
    });
    playlist.addSong({
        name: "Samajavaragamana",
        artist: "S Thaman,Sid Sriram",
        img: "https://wallpapercave.com/dwp1x/wp6123059.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688303278/songs/samajavaragamana.mp3"
    });
    
    playlist.addSong({
        name: "Dopamine Addict",
        artist: "Alec Benjamin",
        img: "https://i.ytimg.com/vi/4LJQ8Ui_8_w/maxresdefault.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688303274/songs/dopamineaddict.mp3"
    });
    
    playlist.addSong({
        name: "Unakkul Naanae",
        artist: "Pritt",
        img: "https://i1.sndcdn.com/artworks-zOSOFzy6DOaeAD5A-LrwtUw-t500x500.png",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688303294/songs/unakkulnaanae.mp3"
    });
    
    playlist.addSong({
        name: "Tum Hi Ho",
        artist: "Arijit Singh",
        img: "https://wallpapercave.com/wp/wp7717914.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688303324/songs/tumhiho.mp3"
    });
    
    playlist.addSong({
        name: "Believer",
        artist: "Imagine Dragons",
        img: "https://e1.pxfuel.com/desktop-wallpaper/634/46/desktop-wallpaper-imagine-dragons-believer-believer-song.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688412543/songs/believer.mp3"
    });
    
    playlist.addSong({
        name: "Paadatha Pattellam",
        artist: "Viswanathan-Ramamoorthy,Dharan Kumar,Sathyaprakash,Nithyashree,Emcee D",
        img: "https://pagalnew.com/coverimages/paadatha-pattellam-rudhran-500-500.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306649/songs/paadathapaattellam.mp3"
    });
    
    playlist.addSong({
        name: "Kaattumalli",
        artist: "Ilaiyaraaja,Ananya Bhat",
        img: "https://c.saavncdn.com/615/Kaattumalli-Trending-Version-Tamil-2023-20230424193336-500x500.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306542/songs/kaattumalli.mp3"
    });
    
    playlist.addSong({
        name: "Ennodu Nee Irundhal",
        artist: "A.R.Rahman,Sid Sriram,Sunitha Sarathy",
        img: "https://i1.sndcdn.com/artworks-000092468035-uzbm3k-t500x500.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306635/songs/ennoduneeirundhal.mp3"
    });
    
    playlist.addSong({
        name: "Nira",
        artist: "Nivas K Prasanna,Sid Sriram,Gautham Vasudev Menon,Malvi Sundaresan",
        img: "https://c.saavncdn.com/790/Takkar-Tamil-2020-20230627165008-500x500.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306657/songs/nira.mp3"
    });
    
    playlist.addSong({
        name: "Vilambara Idaiveli",
        artist: "Hiphop Tamizha,Christopher Stanley,Sudharshan Ashok,Srinisha Jayaseelan",
        img: "https://i.scdn.co/image/ab67616d0000b2733790f4a6ab5674708b8fa36f",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306711/songs/vilambaraidaiveli.mp3"
    });
    
    playlist.addSong({
        name: "Kadhal Kappal",
        artist: "Santhosh Narayanan",
        img: "https://i.scdn.co/image/ab67616d0000b273b78f9ef256d5e815f35d158b",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306550/songs/kadhalkappal.mp3"
    });
    
    playlist.addSong({
        name: "Vaa Vaathi",
        artist: "G.V.Prakash,Dhanush",
        img: "https://i.scdn.co/image/ab67616d0000b2738bda34105de5623bae6bf02e",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306691/songs/vaavaathi.mp3"
    });
    
    playlist.addSong({
        name: "Aval",
        artist: "Santhosh Narayanan,Pradeep,Priya Hemesh",
        img: "https://i.scdn.co/image/ab67616d0000b273803e99ee30bb2d8169a3fa57",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306727/songs/aval.mp3"
    });
    
    playlist.addSong({
        name: "Let Me Down Slowly",
        artist: "Alec Benjamin",
        img: "https://wallpapercave.com/dwp2x/wp5453963.jpg",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306586/songs/letmedownslowly.mp3"
    });
    
    playlist.addSong({
        name: "Shape of You",
        artist: "Ed Sheeran",
        img: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306691/songs/shapeofyou.mp3"
    });
    
    playlist.addSong({
        name: "Cheap Thrills",
        artist: "Sia,Sean Paul",
        img: "https://i.scdn.co/image/ab67616d0000b273fc36b265066a58e205ecbd5c",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306477/songs/cheapthrills.mp3"
    });
    
    playlist.addSong({
        name: "Levitating",
        artist: "Dua Lipa,DaBaby",
        img: "https://i.scdn.co/image/ab67616d0000b273bd26ede1ae69327010d49946",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306598/songs/levitating.mp3"
    });
    
    playlist.addSong({
        name: "Bad Guy",
        artist: "Billie Eilish",
        img: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306453/songs/badguy.mp3"
    });
    
    playlist.addSong({
        name: "Say My Name",
        artist: "David Guetta,Bebe Rexha,J Balvin",
        img: "https://i.scdn.co/image/ab67616d0000b27367e400c9be79e6b0b0086880",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306662/songs/saymyname.mp3"
    });
    
    playlist.addSong({
        name: "Hey Mama",
        artist: "David Guetta,AFROJACK,Bebe Rexha,Nicki Minaj",
        img: "https://i.scdn.co/image/ab67616d0000b2733862d62a50dc6b928651bdeb",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306513/songs/heymama.mp3"
    });
    
    playlist.addSong({
        name: "Into Your Arms",
        artist: "Witt Lowry,Ava Max",
        img: "https://i.scdn.co/image/ab67616d0000b2733953ec40ca0a28a622c4a50f",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306533/songs/intoyourarms.mp3"
    });
    
    playlist.addSong({
        name: "FLOWER",
        artist: "JISOO",
        img: "https://i.scdn.co/image/ab67616d0000b2735a42123d217f8c248ec1a92d",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306563/songs/flower.mp3"
    });
    
    playlist.addSong({
        name: "Dreamers",
        artist: "Jung Kook,BTS,FIFA Sound",
        img: "https://i.scdn.co/image/ab67616d0000b273a4911f7c19f0b3a1ccdad00c",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306603/songs/dreamers.mp3"
    });
    
    playlist.addSong({
        name: "My Universe",
        artist: "Coldplay,BTS",
        img: "https://i.scdn.co/image/ab67616d0000b27378a3b258f5760d71c5c09c7d",
        path: "https://res.cloudinary.com/dclvfa2vt/video/upload/v1688306638/songs/myuniverse.mp3"
    });
    

    // Add other songs similarly...
    
    const playPauseButton = document.getElementById('playPause');
    const playPauseIcon = document.getElementById('playPauseIcon');
    const nextButton = document.getElementById('next');
    const prevButton = document.getElementById('previous');
    const loopButton = document.getElementById('loop');
    const shuffleButton = document.getElementById('shuffle');
    const progressBar = document.getElementById('progressBar');
    const volumeControl = document.getElementById('volumeControl');
    const albumArt = document.getElementById('albumArt');
    const songName = document.getElementById('songName');
    const artistName = document.getElementById('artistName');
    const progressMin = document.getElementById('progressMin');
    const progressMax = document.getElementById('progressMax');

    let isPlaying = false;
    let audio = new Audio();
    let update_timer;

    function loadSong(song) {
        clearInterval(update_timer)
        if (!song) return;
        albumArt.src = song.img;
        songName.textContent = song.name;
        artistName.textContent = song.artist;
        audio.src = song.path;
        audio.load();

        audio.addEventListener('loadedmetadata', () => {
            progressMax.textContent = formatTime(audio.duration);
            progressBar.value = 0;
        });

        if (isPlaying) {
            audio.play();
            playPauseIcon.className = 'fas fa-pause';
        } else {
            playPauseIcon.className = 'fas fa-play';
        }
        update_timer = setInterval(updateProgressBar, 1000);
    }

    function togglePlayPause() {
        if (isPlaying) {
            audio.pause();
            playPauseIcon.className = 'fas fa-play';
        } else {
            audio.play();
            playPauseIcon.className = 'fas fa-pause';
        }
        isPlaying = !isPlaying;
    }

    function nextSong() {
        const next = playlist.nextSong();
        isPlaying = false;
        loadSong(next);
        togglePlayPause();
    }

    function prevSong() {
        const prev = playlist.prevSong();
        if (prev) {
            isPlaying = false;
            loadSong(prev);
            togglePlayPause();
        }
    }

    function updateProgressBar() {
        if (!isNaN(audio.duration)) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressBar.value = progress;
            progressMin.textContent = formatTime(audio.currentTime);
        }
    }

    function updateVolume() {
        audio.volume = volumeControl.value / 100;
    }

    function seekSong() {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
        console.log(progressBar.value);
        
    }

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function toggleLoop() {
        playlist.toggleLoop();
        loopButton.classList.toggle('active'); // Add a visual cue to show loop is active
    }

    function toggleShuffle() {
        playlist.toggleShuffle();
        shuffleButton.classList.toggle('active'); // Add a visual cue to show shuffle is active
    }


    // Event Listeners
    playPauseButton.addEventListener('click', togglePlayPause);
    nextButton.addEventListener('click', nextSong);
    prevButton.addEventListener('click', prevSong);
    loopButton.addEventListener('click', toggleLoop);
    shuffleButton.addEventListener('click', toggleShuffle);
    audio.addEventListener('ended', nextSong); // Move to the next song when the current one ends
    progressBar.addEventListener('input', seekSong);
    volumeControl.addEventListener('input', updateVolume);

    // Load the first song on page load
    loadSong(playlist.getCurrentSong());
});
