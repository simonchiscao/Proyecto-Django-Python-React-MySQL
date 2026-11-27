from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class arriendo(models.Model):
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    tipo_bicicleta =models.CharField(max_length=100,null=True, blank=True)
    periodo_arriendo = models.DateField(null=True,blank=True)
    deposito_garantia = models.CharField(max_length=100,null=True, blank=True)
    forma_pago_choice = (
        ('credito', 'Credito'),
        ('debito', 'Debito')
    )
    forma_pago = models.CharField(choices=forma_pago_choice, max_length=15,null=True,blank=True)

    def __str__(self) -> str:
        return f"Tipo de bicicleta: {self.tipo_bicicleta} | Periodo de arriendo: {self.periodo_arriendo} | Deposito de garantia: {self.deposito_garantia} | Forma de pago: {self.forma_pago}"