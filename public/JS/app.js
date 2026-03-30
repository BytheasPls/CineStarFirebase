import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getFirestore, getDocs, query, where, collection, orderBy } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js';

const firebaseConfig = {
    apiKey: "AIzaSyAkRYxq22EHu4mz5eANYhFS84qfvduJaRc",
    authDomain: "leocinestar-b98f1.firebaseapp.com",
    projectId: "leocinestar-b98f1",
    storageBucket: "leocinestar-b98f1.firebasestorage.app",
    messagingSenderId: "951242848207",
    appId: "1:951242848207:web:0aa4f8e2aaf4d78ef884ba"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
let contenedor = document.getElementById('contenido-interno');
contenedor.innerHTML = ``;

//GET CINES
const getCines = async () => {
    const cinesRef = collection(db, 'cines');
    const q = query(cinesRef, orderBy('id', 'asc'))
    const snapshotCines = await getDocs(q);
    contenedor.innerHTML = `<br/><h1>Nuestros Cines</h1><br/>`;
    snapshotCines.forEach((doc) => {
        const data = doc.data();
        contenedor.innerHTML += `
        <div class="contenido-cine">
	        <img src="img/cine/${data.id}.1.jpg" width="227" height="170"/>
            <div class="datos-cine">
       			<h4>${data.RazonSocial}</h4><br/>
                <span>${data.Direccion} - ${data.Ciudad}<br/><br/>Teléfono: ${data.Telefonos}</span>
            </div>
            <br/>
            <a href="cine.html?id=${data.id}">
                <img src="img/varios/ico-info2.png" width="150" height="40"/>
            </a>
		</div>
        `;
    });
}

window.getCines = getCines;

//GET CINE
const getCine = async (id) => {
    const cinesRef = collection(db, 'cines');
    const q = query(cinesRef, where('id', '==', id));
    const snapshotCine = await getDocs(q);
    var html = "";
    
    snapshotCine.forEach((campo) => {
        const campoData = campo.data();

        html = `<h2>${campoData.RazonSocial}</h2>`;

        html += `
        <div class="cine-info">
			<div class="cine-info datos">
				<p>${campoData.Direccion} - ${campoData.Detalle}</p>
				<p>Teléfono: ${campoData.Telefonos}</p>
				<br/>
                <div class="tabla">
        `;

        campoData.tarifas.forEach((tarifa) => {
            html += `
                <div class="fila">
					<div class="celda-titulo">${tarifa.DiasSemana}</div>
					<div class="celda">${tarifa.Precio}</div>
				</div>
            `;
        })

        html += `
            </div>
			<div class="aviso">
			    <p>A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, 
                a los usuarios que compren sus entradas por el aplicativo de Cine Papaya para Cine Star Comas, Excelsior, Las Américas, Benavides, Breña, 
                San Juan, UNI, Aviación, Sur, Porteño, Tumbes y Tacna.</p>
			</div>
		</div>
        <img src="img/cine/${campoData.id}.2.jpg"/>
		<br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
		<div class="cine-info peliculas">
			<div class="tabla">
        `;

        campoData.peliculas.forEach((pelicula) => {
            html += `
                <div class="tabla">
					<div class="fila">
						<div class="celda-titulo">${pelicula.Titulo}s</div>
						<div class="celda">${pelicula.Horarios}</div>
					</div>
                </div>
            `;
        });        

        html += `
                </div>
		    </div>
		</div>
		<div>
			<img style="float:left;" src="img/cine/1.3.jpg" alt="Imagen del cine"/>
			<span class="tx_gris">Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
				Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
				<br/><br/>
				Visitános y diviértete con nosotros. 
				<br/><br/>
				<b>CINESTAR</b>, siempre pensando en tí. 
			</span>		
		</div>
        `
    })

    contenedor.innerHTML = html;
}

//GET PELICULAS
const getPeliculas = async() => {
    const q = query(collection(db, 'peliculas'), orderBy('id', 'asc'));
    const peliculasSnap = await getDocs(q);
    let html = "";
    html = `<br/><h1>Cartelera</h1><br/>`;
    peliculasSnap.forEach((doc) => {
        const DocData = doc.data();
        
        html += `
        <div class="contenido-pelicula">
			<div class="datos-pelicula">
				<h2>${DocData.Titulo}</h2><br/>
				<p>${DocData.Sinopsis}</p>
				<br/>
                <div class="boton-pelicula"> 
                    <a href="pelicula.html?id=${DocData.id}" >
                       	<img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                    </a>
               	</div>
               	<div class="boton-pelicula"> 
               		<a href="https://www.youtube.com/v/${DocData.Link}" target=_blank  onclick="return hs.htmlExpand(this, { objectType: 'iframe' } )" >
               			<img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
               		</a>
                </div> 
			</div>
			<img src="img/pelicula/${DocData.id}.jpg" width="160" height="226"/><br/><br/>
		</div>
        `;
    });

    contenedor.innerHTML = html;
}

//GET PROXIMOS ESTRENOS
const getPeliculasEstreno = async() => {
    const q = query(collection(db, 'peliculas'), where('id', '>=', 18), orderBy('id', 'asc'));
    const peliculasSnap = await getDocs(q);
    let html = "";
    html = `<br/><h1>Cartelera</h1><br/>`;
    peliculasSnap.forEach((doc) => {
        const DocData = doc.data();
        
        html += `
        <div class="contenido-pelicula">
			<div class="datos-pelicula">
				<h2>${DocData.Titulo}</h2><br/>
				<p>${DocData.Sinopsis}</p>
				<br/>
                <div class="boton-pelicula"> 
                    <a href="pelicula.html?id=${DocData.id}" >
                       	<img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                    </a>
               	</div>
               	<div class="boton-pelicula"> 
               		<a href="https://www.youtube.com/v/${DocData.Link}" target=_blank  onclick="return hs.htmlExpand(this, { objectType: 'iframe' } )" >
               			<img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
               		</a>
                </div> 
			</div>
			<img src="img/pelicula/${DocData.id}.jpg" width="160" height="226"/><br/><br/>
		</div>
        `;
    });

    contenedor.innerHTML = html;
}

//GET PELICULA
const getPelicula = async(id) => {
    const q = query(collection(db, 'peliculas'), where('id', '==', id));
    const peliSnap = await getDocs(q);
    let html = "";
    html += `<br/><h1>Cartelera</h1><br/>`;
    peliSnap.forEach((campo) => {
        const campos = campo.data();
        
        html += `
        <div class="contenido-pelicula">
			<div class="datos-pelicula">
				<h2>${campos.Titulo}</h2>
				<p>${campos.Sinopsis}</p>
				<br/>
				<div class="tabla">
					<div class="fila">
						<div class="celda-titulo">Título Original :</div>
						<div class="celda">${campos.Titulo}</div>
					</div>
					<div class="fila">
						<div class="celda-titulo">Estreno :</div>
						<div class="celda">11 de Enero del 2018</div>
					</div>
					<div class="fila">
						<div class="celda-titulo">Género :</div>
						<div class="celda">Aventura / Acción</div>
					</div>
					<div class="fila">
						<div class="celda-titulo">Director :</div>
						<div class="celda">Jake Kasdan</div>
					</div>
					<div class="fila">
						<div class="celda-titulo">Reparto :</div>
						<div class="celda">Dwayne Johnson, Kevin Hart, Jack Black, Karen Gillan</div>
					</div>
                    
				</div>
			</div>
			<img src="img/pelicula/${campos.id}.jpg" width="160" height="226"><br/><br/>
		</div>
		<div class="pelicula-video">
			<embed src="https://www.youtube.com/v/${campos.Link}" type="application/x-shockwave-flash" allowscriptaccess="always" allowfullscreen="true" width="580" height="400">
		</div>
        `;
    })

    contenedor.innerHTML = html;
}

//ENRUTAMIENTO Y PASE DE PARAMETROS USANDO LA URL
if(window.location.pathname.includes("cines.html")){
    
    getCines();
}else if(window.location.pathname.includes("cine.html")){
    const parametro = new URLSearchParams(window.location.search);
    const idCine = parseInt(parametro.get("id"));

    if(idCine){
        getCine(idCine);
    }
    
}else if(window.location.pathname.includes("peliculas.html")){
    const parametro = new URLSearchParams(window.location.search);
    const idDireccion = parametro.get("id");
    if(idDireccion == "cartelera"){
        getPeliculas();
    }else{
        getPeliculasEstreno();
    }
}else if(window.location.pathname.includes("pelicula.html")){
    const parametro = new URLSearchParams(window.location.search);
    const idPelicula = parseInt(parametro.get("id")); 

    if(idPelicula){
        getPelicula(idPelicula);
    }
}else{

}
