// INICIALIZAR DATOS
if (localStorage.getItem("saldo") === null) {
    localStorage.setItem("saldo", 60000);
}

if (localStorage.getItem("movimientos") === null) {
    localStorage.setItem("movimientos", JSON.stringify([]));
}

if (localStorage.getItem("contactos") === null) {
    localStorage.setItem("contactos", JSON.stringify([]));
}


// LOGIN
$("#loginForm").submit(function (e) {

    e.preventDefault();

    const email = $("#email").val();
    const password = $("#password").val();

    if (
        email === "admin@wallet.com" &&
        password === "1234"
    ) {

        $("#alert-container").html(`
            <div class="alert alert-success">
                Inicio de sesión exitoso
            </div>
        `);

        setTimeout(function () {
            window.location.href = "menu.html";
        }, 1500);

    } else {

        $("#alert-container").html(`
            <div class="alert alert-danger">
                Credenciales incorrectas
            </div>
        `);

    }

});


// MENU PRINCIPAL
if ($("#saldo").length) {

    const saldo = Number(
        localStorage.getItem("saldo")
    );

    $("#saldo").text(
        "$" + saldo.toLocaleString()
    );

    $(".btn").hide().fadeIn(1000);

}

$("#btnDepositar").click(function () {

    $("#alert-container").html(`
        <div class="alert alert-info">
            Redirigiendo a Depositar...
        </div>
    `);

    setTimeout(function () {
        window.location.href = "deposit.html";
    }, 1000);

});

$("#btnEnviar").click(function () {

    $("#alert-container").html(`
        <div class="alert alert-warning">
            Redirigiendo a Enviar Dinero...
        </div>
    `);

    setTimeout(function () {
        window.location.href = "sendmoney.html";
    }, 1000);

});

$("#btnMovimientos").click(function () {

    $("#alert-container").html(`
        <div class="alert alert-primary">
            Redirigiendo a Últimos Movimientos...
        </div>
    `);

    setTimeout(function () {
        window.location.href = "transactions.html";
    }, 1000);

});


// DEPOSITOS
if ($("#currentBalance").length) {

    $("#currentBalance").text(
        "Saldo actual: $" +
        Number(
            localStorage.getItem("saldo")
        ).toLocaleString()
    );

}

$("#depositForm").submit(function (e) {

    e.preventDefault();

    const monto =
        Number($("#depositAmount").val());

    if (monto <= 0) {

        $("#alert-container").html(`
            <div class="alert alert-danger">
                Ingrese un monto válido
            </div>
        `);

        return;
    }

    let saldo =
        Number(
            localStorage.getItem("saldo")
        );

    saldo += monto;

    localStorage.setItem(
        "saldo",
        saldo
    );

    let movimientos =
        JSON.parse(
            localStorage.getItem("movimientos")
        );

    movimientos.push(
        "deposito +$" + monto
    );

    localStorage.setItem(
        "movimientos",
        JSON.stringify(movimientos)
    );

    $("#depositMessage").html(`
        Se depositaron $${monto}
    `);

    $("#alert-container").html(`
        <div class="alert alert-success">
            Depósito realizado correctamente
        </div>
    `);

    setTimeout(function () {
        window.location.href = "menu.html";
    }, 2000);

});


// CONTACTOS
$("#saveContact").click(function () {

    const nombre =
        $("#contactName").val();

    const cbu =
        $("#contactCbu").val();

    const alias =
        $("#contactAlias").val();

    const banco =
        $("#contactBank").val();

    if (
        nombre === "" ||
        cbu === "" ||
        alias === "" ||
        banco === ""
    ) {

        alert(
            "Complete todos los campos"
        );

        return;
    }

    if (cbu.length < 10) {

        alert("CBU inválido");

        return;
    }

    let contactos =
        JSON.parse(
            localStorage.getItem("contactos")
        );

    contactos.push({
        nombre,
        alias,
        banco
    });

    localStorage.setItem(
        "contactos",
        JSON.stringify(contactos)
    );

    alert(
        "Contacto agregado correctamente"
    );

});


// AUTOCOMPLETAR CONTACTOS
$("#searchContact").keyup(function () {

    const texto =
        $(this)
        .val()
        .toLowerCase();

    let contactos =
        JSON.parse(
            localStorage.getItem("contactos")
        );

    $("#contactList").html("");

    if (texto === "") {
        return;
    }

    contactos.forEach(function (contacto) {

        if (
            contacto.nombre
            .toLowerCase()
            .includes(texto)
            ||
            contacto.alias
            .toLowerCase()
            .includes(texto)
        ) {

            $("#contactList").append(`
                <div class="list-group-item">
                    ${contacto.nombre}
                    (${contacto.alias})
                </div>
            `);

        }

    });

});


// BUSCAR CONTACTO
$("#searchBtn").click(function () {

    const busqueda =
        $("#searchContact")
        .val()
        .toLowerCase();

    let contactos =
        JSON.parse(
            localStorage.getItem("contactos")
        );

    const encontrado =
        contactos.find(
            c =>
            c.nombre
            .toLowerCase()
            .includes(busqueda)
            ||
            c.alias
            .toLowerCase()
            .includes(busqueda)
        );

    if (encontrado) {

        $("#contactList").html(`
            <div class="alert alert-success">
                Contacto encontrado:
                ${encontrado.nombre}
            </div>
        `);

        $("#sendMoneyBtn").show();

    } else {

        $("#contactList").html(`
            <div class="alert alert-danger">
                Contacto no encontrado
            </div>
        `);

        $("#sendMoneyBtn").hide();

    }

});


// ENVIAR DINERO
$("#sendMoneyBtn").click(function () {

    const monto =
        Number(
            $("#sendAmount").val()
        );

    let saldo =
        Number(
            localStorage.getItem("saldo")
        );

    if (
        monto <= 0 ||
        monto > saldo
    ) {

        $("#sendMessage").html(`
            <div class="alert alert-danger">
                Saldo insuficiente o monto inválido
            </div>
        `);

        return;
    }

    saldo -= monto;

    localStorage.setItem(
        "saldo",
        saldo
    );

    let movimientos =
        JSON.parse(
            localStorage.getItem("movimientos")
        );

    movimientos.push(
        "transferencia -$" + monto
    );

    localStorage.setItem(
        "movimientos",
        JSON.stringify(movimientos)
    );

    $("#sendMessage").html(`
        <div class="alert alert-success">
            Transferencia realizada correctamente
        </div>
    `);

    setTimeout(function () {
        window.location.href = "menu.html";
    }, 2000);

});


// MOVIMIENTOS
function mostrarMovimientos(filtro) {

    let movimientos =
        JSON.parse(
            localStorage.getItem("movimientos")
        );

    $("#movementsList").html("");

    if (
        movimientos.length === 0
    ) {

        $("#movementsList").html(`
            <li class="list-group-item text-center">
                No hay movimientos registrados
            </li>
        `);

        return;
    }

    movimientos.forEach(function (movimiento) {

        if (
            filtro === "todos"
            ||
            movimiento.includes(filtro)
        ) {

            $("#movementsList").append(`
                <li class="list-group-item">
                    ${movimiento}
                </li>
            `);

        }

    });

}

if ($("#movementsList").length) {

    mostrarMovimientos("todos");

}

$("#filterType").change(function () {

    mostrarMovimientos(
        $(this).val()
    );

});