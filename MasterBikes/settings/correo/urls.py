from django.urls import path
from . import views


app_name = 'correo'

urlpatterns = [
    path('enviar/', views.enviar_correo, name='enviar_correo'),
    path('success/', views.success, name='success'),
    ]