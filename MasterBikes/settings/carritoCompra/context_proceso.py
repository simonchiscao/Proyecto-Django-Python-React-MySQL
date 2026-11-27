def importe_total_carro(request):
    total = 0
    if request.user.is_authenticated:
        if "carrito" in request.session.keys():
            for key, value in request.session["carrito"].items():
                total=total+float(value["precio"])
    else:
         total="debe estar logeado"

    return {"importe_total_carro": total}