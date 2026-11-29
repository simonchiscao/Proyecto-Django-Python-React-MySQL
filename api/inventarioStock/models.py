from django.db import models
# Create your models here.

class productoReparación(models.Model):
    nombreProductoReparación = models.CharField(max_length=255)
    descripciónProductoReparación = models.TextField(blank=True, null=True)
    precioProductoReparación = models.DecimalField(max_digits=10, decimal_places=2)
    cantidadEnStock = models.PositiveIntegerField()
    fechaCreación = models.DateTimeField(auto_now_add=True)