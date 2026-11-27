from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class reparación(models.Model):
    dia_reparación =models.DateField(null=True,blank=True)
    hora_reparación = models.CharField(max_length=100,null=True, blank=True)
    problema_reparación =models.CharField(max_length=100,null=True, blank=True)
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    email_usuario = models.EmailField(max_length=254, null=True, blank=True)

    def save(self, *args, **kwargs):
        # Al guardar la instancia, asegurarse de que el email del usuario esté actualizado
        self.email_usuario = self.usuario.email
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"Dia de reparación: {self.dia_reparación} | Hora de reparación: {self.hora_reparación} | Problema de reparación: {self.problema_reparación} | Usuario: {self.usuario}| Email: {self.email_usuario}" 
    