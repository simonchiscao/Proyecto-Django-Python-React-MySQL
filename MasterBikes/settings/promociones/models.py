from django.db import models

# Create your models here.

class promociones(models.Model):
    descripciónPromoción =models.CharField(max_length=50, null=False)
    imagenPromoción = models.ImageField(upload_to='imagenes/',null=True,blank=True)

    def __str__(self) -> str:
        return f"Id: {self.pk} | Descripción: {self.descripciónPromoción} | Imagen: {self.imagenPromoción}"
