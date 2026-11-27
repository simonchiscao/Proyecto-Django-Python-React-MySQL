from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class producto(models.Model):
    nombreProducto =models.CharField(max_length=150, null=False, blank=True)
    descripciónProducto =models.CharField(max_length=3000, null=False)
    precioProducto = models.DecimalField(max_digits=10, decimal_places=3)
    imagenProducto = models.ImageField(upload_to='Productos',null=True,blank=True)
    
    def __str__(self) -> str:
        return f" Nombre: {self.nombreProducto} | Imagen: {self.imagenProducto} | Descripcion: {self.descripciónProducto}| precioProducto: {self.precioProducto}"
