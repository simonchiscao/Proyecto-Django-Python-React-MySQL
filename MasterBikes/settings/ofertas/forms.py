from django import forms
from .models import ofertas

class FormsOfertas(forms.ModelForm):
    descuento = forms.IntegerField(max_value=100000)
    descripciónOfertas = forms.CharField(min_length=2,max_length=50)
    imagenOfertas = forms.ImageField()
    class Meta:
        model = ofertas
        fields = ['descuento','descripciónOfertas','imagenOfertas']