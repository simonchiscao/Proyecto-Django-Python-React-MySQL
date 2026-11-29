from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from login.views import (
    user_login,
    user_logout,
    register,
    home,
    index,
    api_csrf,
    api_sesion_actual,
    api_login,
    api_register,
    api_logout,
)
from reparación.views import (
    agregarReparacion,
    actualizarReparacion,
    eliminar_Reparación,
    listadoReparacion,
    api_listar_reparaciones,
    api_agregar_reparacion,
    api_actualizar_reparacion,
    api_eliminar_reparacion,
    api_contacto_reparacion,
)
from arriendo.views import (
    agregarArrendar,
    actualizarArriendo,
    eliminar_Arriendo,
    listadoArriendo,
    api_listar_arriendos,
    api_agregar_arriendo,
    api_actualizar_arriendo,
    api_eliminar_arriendo,
)
from promociones.views import (
    agregarPromoción,
    listadoPromoción,
    api_listar_promociones,
    api_agregar_promocion,
)
from ofertas.views import (
    agregarOfertas,
    listadoOfertas,
    api_listar_ofertas,
    api_agregar_oferta,
)
from carritoCompra.views import (
    indexCarrito,
    listadoCarritoCompra,
    listadoCarritoCompraa,
    actualizarReparacionn,
    api_obtener_carrito,
    api_agregar_producto_carrito,
    api_eliminar_producto_carrito,
    api_restar_producto_carrito,
    api_sumar_producto_carrito,
    api_limpiar_carrito,
    api_guardar_carrito,
    api_seguimiento_carrito,
    api_actualizar_seguimiento,
)
from correo.views import (
    listadoProductosCorreo,
    api_listado_reparaciones_correo,
    api_enviar_correo,
)
from productos.views import (
    agregarProducto,
    listadoProducto,
    api_listar_productos,
    api_agregar_producto,
    api_actualizar_producto,
)
from inventarioStock.views import (
    crear_producto_reparacion,
    listadoProductoInventario,
    eliminarProductoInventario,
    actualizarProductoInventario,
    api_listar_inventario,
    api_crear_inventario,
    api_actualizar_inventario,
    api_eliminar_inventario,
)

urlpatterns = [
    # --- Rutas HTML / Tradicionales ---
    path('admin/', admin.site.urls),
    path('', index, name='index'),
    path('login/', user_login, name='login'),
    path('logout/', user_logout, name='user_logout'),
    path('home/', home, name='home'),
    path('register/', register, name='register'),

    # Reparacion (HTML)
    path('reparacionBicicleta/', agregarReparacion, name="arrendar"),
    path('historialReparacion/', listadoReparacion, name="historial_reparacion"),
    path('eliminar-Reparacion/<int:id>/', eliminar_Reparación, name="eliminar_reparacion"),
    path('actualizarReparacion/<int:id>/', actualizarReparacion, name='actualizar_reparacion'),

    # Arriendo (HTML)
    path('arrendarBicicleta/', agregarArrendar, name="reparacion"),
    path('historialArriendo/', listadoArriendo, name="historial_arriendo"),
    path('actualizarArriendo/<int:id>/', actualizarArriendo, name='actualizar_arriendo'),
    path('eliminar-Arriendo/<int:id>/', eliminar_Arriendo, name='eliminar_Arriendo'),

    # Producto y seguimiento (HTML)
    path('agregarProducto/', agregarProducto, name="producto"),
    path('listadoProducto/', listadoProducto, name="listado_producto"),
    path('seguimiento/', listadoCarritoCompra, name='seguimiento'),
    path('seguimientoCrud/', listadoCarritoCompraa, name='seguimiento_crud'),
    path('actualizarReparacionn/<int:id>/', actualizarReparacionn, name='actualizar_reparacionn'),
    path('carro/', include('carritoCompra.urls')),
    path('correo/', include('correo.urls')),

    # Promocion y ofertas (HTML)
    path('agregarPromociones/', agregarPromoción, name="promociones"),
    path('listadoPromoción/', listadoPromoción, name="listado_Promociones"),
    path('agregarOfertas/', agregarOfertas, name="Ofertas"),
    path('listadoOfertas/', listadoOfertas, name="listado_Ofertas"),
    path('carrito/', indexCarrito, name="carrito"),

    # Tecnico / Inventario (HTML)
    path('listadoProductoCorreo/', listadoProductosCorreo, name="listado_producto_correo"),
    path('agregarProductoInventario/', crear_producto_reparacion, name="crear_producto_reparación"),
    path('listadoProductoInventario/', listadoProductoInventario, name="listado_producto_inventario"),
    path('actualizarProductoInventario/<int:id>/', actualizarProductoInventario, name='actualizar_producto_inventario'),
    path('eliminarProductoInventario/<int:id>/', eliminarProductoInventario, name='eliminar_producto_inventario'),

    # --- Rutas API JSON (/api/...) ---
    # Auth / Sesion
    path('api/auth/csrf/', api_csrf, name='api_csrf'),
    path('api/auth/sesion/', api_sesion_actual, name='api_sesion_actual'),
    path('api/auth/login/', api_login, name='api_login'),
    path('api/auth/register/', api_register, name='api_register'),
    path('api/auth/logout/', api_logout, name='api_logout'),

    # Productos
    path('api/productos/', api_listar_productos, name='api_listar_productos'),
    path('api/productos/agregar/', api_agregar_producto, name='api_agregar_producto'),
    path('api/productos/<int:id>/actualizar/', api_actualizar_producto, name='api_actualizar_producto'),

    # Arriendo
    path('api/arriendo/', api_listar_arriendos, name='api_listar_arriendos'),
    path('api/arriendo/agregar/', api_agregar_arriendo, name='api_agregar_arriendo'),
    path('api/arriendo/<int:id>/actualizar/', api_actualizar_arriendo, name='api_actualizar_arriendo'),
    path('api/arriendo/<int:id>/eliminar/', api_eliminar_arriendo, name='api_eliminar_arriendo'),

    # Carrito de compras y seguimiento
    path('api/carrito/', api_obtener_carrito, name='api_obtener_carrito'),
    path('api/carrito/agregar/<int:producto_id>/', api_agregar_producto_carrito, name='api_agregar_producto_carrito'),
    path('api/carrito/eliminar/<int:producto_id>/', api_eliminar_producto_carrito, name='api_eliminar_producto_carrito'),
    path('api/carrito/restar/<int:producto_id>/', api_restar_producto_carrito, name='api_restar_producto_carrito'),
    path('api/carrito/sumar/<int:producto_id>/', api_sumar_producto_carrito, name='api_sumar_producto_carrito'),
    path('api/carrito/limpiar/', api_limpiar_carrito, name='api_limpiar_carrito'),
    path('api/carrito/guardar/', api_guardar_carrito, name='api_guardar_carrito'),
    path('api/carrito/seguimiento/', api_seguimiento_carrito, name='api_seguimiento_carrito'),
    path('api/carrito/seguimiento/<int:id>/actualizar/', api_actualizar_seguimiento, name='api_actualizar_seguimiento'),

    # Reparacion y contacto
    path('api/reparacion/', api_listar_reparaciones, name='api_listar_reparaciones'),
    path('api/reparacion/agregar/', api_agregar_reparacion, name='api_agregar_reparacion'),
    path('api/reparacion/<int:id>/actualizar/', api_actualizar_reparacion, name='api_actualizar_reparacion'),
    path('api/reparacion/<int:id>/eliminar/', api_eliminar_reparacion, name='api_eliminar_reparacion'),
    path('api/reparacion/contacto/', api_contacto_reparacion, name='api_contacto_reparacion'),

    # Correo tecnico
    path('api/correo/reparaciones/', api_listado_reparaciones_correo, name='api_listado_reparaciones_correo'),
    path('api/correo/enviar/', api_enviar_correo, name='api_enviar_correo'),

    # Inventario stock
    path('api/inventario/', api_listar_inventario, name='api_listar_inventario'),
    path('api/inventario/crear/', api_crear_inventario, name='api_crear_inventario'),
    path('api/inventario/<int:id>/actualizar/', api_actualizar_inventario, name='api_actualizar_inventario'),
    path('api/inventario/<int:id>/eliminar/', api_eliminar_inventario, name='api_eliminar_inventario'),

    # Ofertas y promociones
    path('api/ofertas/', api_listar_ofertas, name='api_listar_ofertas'),
    path('api/ofertas/agregar/', api_agregar_oferta, name='api_agregar_oferta'),
    path('api/promociones/', api_listar_promociones, name='api_listar_promociones'),
    path('api/promociones/agregar/', api_agregar_promocion, name='api_agregar_promocion'),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)