const buscar = document.getElementById('buscar');
const btnLimpiar = document.getElementById('btnLimpiar');
const resultadoBusqueda = document.getElementById('resultadoBusqueda');
const productos = document.querySelectorAll('.producto');
const detalle = document.getElementById('detalle');
const listaPedido = document.getElementById('listaPedido');
const totalTexto = document.getElementById('total');

let total = 0;

function filtrarTortas(){
    const texto = buscar.value.toLowerCase();
    let cantidad = 0;

    productos.forEach(function(producto){
        const nombre = producto.dataset.nombre;

        if(nombre.includes(texto)){
            producto.classList.remove('oculto');
            cantidad++;
        }else{
            producto.classList.add('oculto');
        }
    });

    resultadoBusqueda.textContent = 'Tortas encontradas: ' + cantidad;
}

function limpiarDetalle(){
    while(detalle.children.length > 1){
        detalle.removeChild(detalle.lastChild);
    }
}

function mostrarDetalle(producto){
    limpiarDetalle();

    const titulo = document.createElement('h3');
    const descripcion = document.createElement('p');
    const precio = document.createElement('p');

    titulo.textContent = producto.querySelector('h3').textContent;
    descripcion.textContent = producto.dataset.desc;
    precio.textContent = 'Precio referencial: $' + producto.dataset.precio;

    detalle.append(titulo, descripcion, precio);
}

function agregarPedido(producto){
    const li = document.createElement('li');
    const boton = document.createElement('button');
    const precio = Number(producto.dataset.precio);

    li.textContent = producto.querySelector('h3').textContent + ' - $' + precio + ' ';
    boton.textContent = 'Eliminar';

    boton.addEventListener('click', function(){
        listaPedido.removeChild(li);
        total = total - precio;
        totalTexto.textContent = 'Total: $' + total;
    });

    li.appendChild(boton);
    listaPedido.appendChild(li);

    total = total + precio;
    totalTexto.textContent = 'Total: $' + total;
}

buscar.addEventListener('input', filtrarTortas);

btnLimpiar.addEventListener('click', function(){
    buscar.value = '';
    filtrarTortas();
});

productos.forEach(function(producto){
    const btnDetalle = producto.querySelector('.btnDetalle');
    const btnAgregar = producto.querySelector('.btnAgregar');

    btnDetalle.addEventListener('click', function(){
        mostrarDetalle(producto);
    });

    btnAgregar.addEventListener('click', function(){
        agregarPedido(producto);
    });
});

filtrarTortas();
