import { Component, OnInit } from "@angular/core";

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: '../../templates/footer/index.html',
  styleUrl: '../../templates/footer/style.css'
})

export class FooterComponent{
 isRadio = false;
 audio = new Audio('assets/musics/vibesmusic.mp3');

 toggleColor(){
  this.isRadio = !this.isRadio;
  if(this.isRadio){
    this.audio.play();
  }else{
    this.audio.pause();
    this.audio.currentTime = 0;
  }
 }

}