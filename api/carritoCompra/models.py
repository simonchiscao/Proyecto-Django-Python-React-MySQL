from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class ItemCarrito(models.Model):
    producto_id = models.IntegerField()
    nombre = models.CharField(max_length=100)
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    cantidad = models.IntegerField()
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    seguimiento_choice = (
        ('enrevisión', 'En Revisión'),
        ('empaquetando', 'Empaquetando'),
        ('enruta', 'En Ruta'),
        ('llegando', 'Llegando'),
        ('entregado', 'Entregado')
    )
    seguimiento = models.CharField(choices=seguimiento_choice, max_length=15,null=True,blank=True)
    fechaEstadoSeguimiento = models.DateField(null=True,blank=True)

    def __str__(self):
        return self.nombre