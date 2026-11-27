"""
URL configuration for settings project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from login.views import user_login,user_logout, register,home, index
from reparación.views import agregarReparacion,actualizarReparacion,eliminar_Reparación,listadoReparacion
from arriendo.views import agregarArrendar, actualizarArriendo,eliminar_Arriendo,listadoArriendo
from promociones.views import agregarPromoción, listadoPromoción
from ofertas.views import agregarOfertas, listadoOfertas
from carritoCompra.views import indexCarrito
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from correo.views import listadoProductosCorreo
from carritoCompra.views import listadoCarritoCompra, listadoCarritoCompraa, actualizarReparacionn
from productos.views import agregarProducto, listadoProducto
from inventarioStock.views import crear_producto_reparacion, listadoProductoInventario, eliminarProductoInventario, actualizarProductoInventario

urlpatterns = [
    #Login/register/logout/home
    path('admin/', admin.site.urls),
    path('', index, name='index'),
    path('login/', user_login, name='login'),
    path('home/', home, name='home'),
    path('register/', register, name='register'),
    path('login/', user_logout, name='user_logout'),

    #reparacion
    path('reparacionBicicleta/', agregarReparacion, name="arrendar"),
    path('historialReparacion/', listadoReparacion, name="historial_reparacion"),
    path('eliminar-Reparacion/<int:id>/', eliminar_Reparación, name="eliminar_reparacion"),
    path('actualizarReparacion/<int:id>/', actualizarReparacion, name='actualizar_reparacion'),

    #arriendo
    path('arrendarBicicleta/', agregarArrendar, name="reparacion"),
    path('historialArriendo/', listadoArriendo, name="historial_arriendo"),
    path('actualizarArriendo/<int:id>/', actualizarArriendo, name='actualizar_arriendo'),
    path('eliminar-Arriendo/<int:id>/', eliminar_Arriendo, name='eliminar_Arriendo'),

    #producto
    path('agregarProducto/', agregarProducto, name="producto"),
    path('listadoProducto/', listadoProducto, name="listado_producto"),
    path('seguimiento/', listadoCarritoCompra, name='seguimiento'),
    path('seguimientoCrud/', listadoCarritoCompraa, name='seguimiento_crud'),
    path('actualizarReparacionn/<int:id>/', actualizarReparacionn, name='actualizar_reparacionn'),
    path('carro/', include('carritoCompra.urls')),
    path('correo/', include('correo.urls')),

    
    #promocion
    path('agregarPromociones/', agregarPromoción, name="promociones"),
    path('listadoPromoción/', listadoPromoción, name="listado_Promociones"), 
    #ofertas
    path('agregarOfertas/', agregarOfertas, name="Ofertas"),
    path('listadoOfertas/', listadoOfertas, name="listado_Ofertas"),
    path('carrito/', indexCarrito, name="carrito"),

    #técnico
    path('listadoProductoCorreo/', listadoProductosCorreo, name="listado_producto_correo"),
    path('agregarProductoInventario/', crear_producto_reparacion, name="crear_producto_reparación"),
    path('listadoProductoInventario/', listadoProductoInventario, name="listado_producto_inventario"),
    path('actualizarProductoInventario/<int:id>/', actualizarProductoInventario, name='actualizar_producto_inventario'),
    path('eliminarProductoInventario/<int:id>/', eliminarProductoInventario, name='eliminar_producto_inventario'),


]


urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
