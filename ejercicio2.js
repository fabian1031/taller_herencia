class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo;
        this.genero = genero;
        this.anio = anio;
        this.disponible = true;
    }
    ficha() {
        return "titulo: " + this.titulo + "- Genero : " + this.genero + " - año : " + this.anio;
    }
    retirar() {
        this.disponible = false;
        return "el contenido " + this.titulo + " ha sido retirado";
    }
    estado() {
    return "el contenido " + this.titulo + (this.disponible ? " esta disponible" : " esta retirado");
}
}

class Pelicula extends Contenido {
    constructor(titulo, genero, anio, duracion) {
        super(titulo, genero, anio);
        this.duracion = duracion;
    }
    duracionFormateada() {
        let horas = Math.floor(this.duracion / 60);
        let mins = this.duracion % 60;
        return horas + "h " + mins + "min";
    }
    ficha() {
        return super.ficha() + " - duracion: " + this.duracionFormateada();
    }
}

class Serie extends Contenido {
    constructor(titulo, genero, anio, temporadas) {
        super(titulo, genero, anio);
        this.temporadas = temporadas;
        this.episodiosPorTemporada = 0;
    }

    registrarEpisodios(cantidad) {
        this.episodiosPorTemporada = cantidad;
        return "se registraron " + cantidad + " episodios por temporada";
    }
    totalEpisodios() {
        return this.temporadas * this.episodiosPorTemporada;
    }
    ficha() {
        return super.ficha() + " temporadas: " + this.temporadas + " total episodios " + this.totalEpisodios();
    }
}
let pelicula1 = new Pelicula("Inception", " ciencia ficcion", 2010, 148);
let pelicula2 = new Pelicula("Batman", "acion", 2022, 176);
let pelicula3 = new Pelicula("Soul", "Aaimacion", 2020, 100);
//====================================================//
let serie1 = new Serie("The Boys", "accion", 2019, 4);
let serie2 = new Serie("Dark", "auspenso", 2017, 3);
let serie3 = new Serie("The Bear", "drama", 2022, 2);

serie1.registrarEpisodios(8);
serie2.registrarEpisodios(8);
serie3.registrarEpisodios(10);

let catalogo = [pelicula1, pelicula2, pelicula3, serie1, serie2, serie3];

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}

console.log(pelicula1.retirar());
console.log(serie2.retirar());
console.log(pelicula1.estado());
console.log(serie2.estado());

let disponiblesCount = 0;
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible) {
        disponiblesCount++;
    }
}

console.log("quedaron disponibles = " + disponiblesCount);