import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const contenedor = document.getElementById("contenedor-pedidos");

async function cargarPedidos() {

    const snapshot = await getDocs(collection(db, "pedidos"));

    contenedor.innerHTML = "";

    if(snapshot.empty){
        contenedor.innerHTML="<h2>No hay pedidos</h2>";
        return;
    }

    snapshot.forEach(documento=>{

        const p=documento.data();

        let productos="";

        if(p.carrito){

            p.carrito.forEach(item=>{

                productos+=`
                <div>
                    ${item.nombre} x${item.cantidad}
                </div>
                `;

            });

        }

        contenedor.innerHTML+=`

        <div class="pedido">

            <div class="top">

                <div class="titulo">
                    Pedido
                </div>

                <button onclick="eliminarPedido('${documento.id}')">
                    Eliminar
                </button>

            </div>

            <div class="info"><b>Nombre:</b> ${p.nombre}</div>

            <div class="info"><b>Teléfono:</b> ${p.telefono}</div>

            <div class="info"><b>Dirección:</b> ${p.direccion}</div>

            <div class="info"><b>Tipo:</b> ${p.tipoPedido}</div>

            <div class="info"><b>Horario:</b> ${p.horario}</div>

            <div class="info"><b>Notas:</b> ${p.notas || ""}</div>

            <div class="info"><b>Total:</b> S/. ${p.total}</div>

            <div class="info"><b>Método:</b> ${p.metodoPago}</div>

            <div class="info"><b>Fecha:</b> ${p.fecha}</div>

            <div class="carrito">

                <b>Productos</b>

                ${productos}

            </div>

        </div>

        `;

    });

}

window.eliminarPedido=async(id)=>{

    await deleteDoc(doc(db,"pedidos",id));

    cargarPedidos();

}
console.log("Cargando pedidos...");
cargarPedidos();

setInterval(cargarPedidos,2000);