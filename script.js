console.log("Welcome to Spotify");
let songIndex= 0;
let audioElement= new Audio("songs/1.mp3");
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItems'));
let songs=[
    {songName :"let me love you",  filepath :"songs/1.mp3",coverpath :"covers/1.jpg "},
    {songName :"peaceful morning",  filepath :"songs/2.mp3",coverpath :"covers/2.jpg "},
    {songName :"fresh",  filepath :"songs/3.mp3",coverpath :"covers/3.jpg "},
    {songName :"running night ",  filepath :"songs/4.mp3",coverpath :"covers/4.jpg "},
    {songName :"jungle wave ",  filepath :"songs/5.mp3",coverpath :"covers/5.jpg "},
    {songName :" fresh morning ",  filepath :"songs/6.mp3",coverpath :"covers/6.jpg "},
    {songName :" embrace",  filepath :"songs/7.mp3",coverpath :"covers/7.jpg "},
    {songName :"future design",  filepath :"songs/8.mp3",coverpath :"covers/8.jpg "},
    {songName :"tell me what",  filepath :"songs/9.mp3",coverpath :"covers/9.jpg "},
    {songName :"sandbreaker", filepath :"songs/10.mp3",coverpath :"covers/10.jpg "}
]
songItems.forEach((element) => {
    console.log(element,i);
    element.getElementsByTagName("img")[0].src= songs[i].coverpath;
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName; 
});
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0) {
          audioElement.play();
          masterPlay.classList.remove('fa-circle-play');
          masterPlay.classList.add('fa-circle-pause');
          gif.style.opacity=1;
    }
    else{
          audioElement.pause();
          masterPlay.classList.remove('fa-circle-pause');
          masterPlay.classList.add('fa-circle-play');
          gif.style.opacity=0;
    }
})
audioElement.addEventListener('timeupdate', ()=>{ 
       progress = parseInt((audioElement.currentTime/ audioElement.duration)*100);
       myProgressBar.value=progress;
})
myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime=myProgressBar.value * audioElement.duration/100;
})
