from django.db import models

# Create your models here.

class ofertas(models.Model):
    descuento =models.DecimalField(null=False, max_digits=10, decimal_places=2)
    descripciónOfertas =models.CharField(max_length=50, null=False)
    imagenOfertas = models.ImageField(upload_to='imagenes/',null=True,blank=True)

    def __str__(self) -> str:
        return f"Id: {self.pk} | Descuento: {self.descuento} | Descripción: {self.descripciónOfertas} | Imagen: {self.imagenOfertas}"
