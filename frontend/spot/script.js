document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('loginBtn');

  loginBtn.addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    // Aquí podrías agregar lógica para verificar el usuario y contraseña
    // Si la verificación es exitosa, redirige al usuario a otra página
    window.location.href = '/inicio.html'; // Ruta relativa desde la raíz del servidor
  });
});


document.addEventListener('DOMContentLoaded', function() {
  const niveles = document.querySelectorAll('.nivel');
  niveles.forEach((nivel, index) => {
      setTimeout(() => {
          nivel.classList.add('visible');
      }, index * 700); // Retraso progresivo
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const container = document.querySelector('.container');
  const dynamicContainer = document.getElementById('dynamic-container2');
  const buttons = document.querySelectorAll('.boton-circulo');
  let currentCenteredIndex = null;

  buttons.forEach(button => {
      button.addEventListener('click', function() {
          const index = parseInt(this.getAttribute('data-index'));

          // Si el botón ya está centrado, no hacer nada
          if (index === currentCenteredIndex) {
              return;l
          }

          const rect = this.getBoundingClientRect();
          const buttonCenter = rect.left + rect.width / 2;
          const windowCenter = window.innerWidth / 2;
          const offset = windowCenter - buttonCenter;

          dynamicContainer.style.transform = `translateX(${offset}px)`;
          currentCenteredIndex = index;
      });
  });
});




function Banner(){
	
  var keyword = "LAPIRAMIDE";
	var canvas;
	var context;
	
	var bgCanvas;
	var bgContext;
	
	var denseness = 10;
	
	//Each particle/icon
	var parts = [];
	
	var mouse = {x:-100,y:-100};
	var mouseOnScreen = false;
	
	var itercount = 0;
	var itertot = 40;
	
	this.initialize = function(canvas_id){
		canvas = document.getElementById(canvas_id);
		context = canvas.getContext('2d');
		
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		
		bgCanvas = document.createElement('canvas');
		bgContext = bgCanvas.getContext('2d');
		
		bgCanvas.width = window.innerWidth;
		bgCanvas.height = window.innerHeight;
	
		canvas.addEventListener('mousemove', MouseMove, false);
		canvas.addEventListener('mouseout', MouseOut, false);
			
		start();
	}
	
	var start = function(){
		bgContext.fillStyle = "#0000FF"; // Azul
		bgContext.font = '327px impact';
		bgContext.fillText(keyword, 350, 475);
		
		clear();	
		getCoords();
	  }
	  
	
	var getCoords = function(){
		var imageData, pixel, height, width;
		
		imageData = bgContext.getImageData(0, 0, canvas.width, canvas.height);
		
		// quickly iterate over all pixels - leaving density gaps
	    for(height = 0; height < bgCanvas.height; height += denseness){
            for(width = 0; width < bgCanvas.width; width += denseness){   
               pixel = imageData.data[((width + (height * bgCanvas.width)) * 4) - 1];
                  //Pixel is black from being drawn on. 
                  if(pixel == 255) {
                    drawCircle(width, height);
                  }
            }
        }
        
        setInterval( update, 40 );
	}
	
	var drawCircle = function(x, y){
		
		var startx = (Math.random() * canvas.width);
		var starty = (Math.random() * canvas.height);
		
		var velx = (x - startx) / itertot;
		var vely = (y - starty) / itertot;	
		
		parts.push(
			{c: '#' + (Math.random() * 0x949494 + 0xaaaaaa | 0).toString(16),
			 x: x, //goal position
			 y: y,
			 x2: startx, //start position
			 y2: starty,
			 r: true, //Released (to fly free!)
			 v:{x:velx , y: vely}
			}
		)
	}
		
	var update = function(){
		var i, dx, dy, sqrDist, scale;
		itercount++;
		clear();
		for (i = 0; i < parts.length; i++){
					
			//If the dot has been released
			if (parts[i].r == true){
				//Fly into infinity!!
				parts[i].x2 += parts[i].v.x;
		        parts[i].y2 += parts[i].v.y;
			//Perhaps I should check if they are out of screen... and kill them?
			}
			if (itercount == itertot){
				parts[i].v = {x:(Math.random() * 6) * 2 - 6 , y:(Math.random() * 6) * 2 - 6};
				parts[i].r = false;
			}
			
	
			//Look into using svg, so there is no mouse tracking.
			//Find distance from mouse/draw!
			dx = parts[i].x - mouse.x;
	        dy = parts[i].y - mouse.y;
	        sqrDist =  Math.sqrt(dx*dx + dy*dy);
			
			if (sqrDist < 20){
				parts[i].r = true;
			} 			

			//Draw the circle
			context.fillStyle = parts[i].c;
			context.beginPath();
			context.arc(parts[i].x2, parts[i].y2, 4 ,0 , Math.PI*2, true);
			context.closePath();
	    	context.fill();	
				
		}	
	}
	
	var MouseMove = function(e) {
	    if (e.layerX || e.layerX == 0) {
	    	//Reset particle positions
	    	mouseOnScreen = true;
	    	
	    	
	        mouse.x = e.layerX - canvas.offsetLeft;
	        mouse.y = e.layerY - canvas.offsetTop;
	    }
	}
	
	var MouseOut = function(e) {
		mouseOnScreen = false;
		mouse.x = -100;
		mouse.y = -100;	
	}
	
	//Clear the on screen canvas
	var clear = function(){
		context.fillStyle = '#111';
		context.beginPath();
  		context.rect(0, 0, canvas.width, canvas.height);
 		context.closePath();
 		context.fill();
	}
}

var banner = new Banner();
banner.initialize("canvas");



const images = document.querySelectorAll('.image');
images.forEach(function(image, i) {
  image.addEventListener('click', function() {
    const isActive = this.classList.contains('only-hover');
    images.forEach(function(img) {
      img.classList.remove('only-hover');
    });
    if (i !== 0 & !isActive) {
      this.classList.add('only-hover');
    } else if (i == 0) {
      this.closest('.gallery').classList.toggle('hidden-gallery');
    }
  });
});

