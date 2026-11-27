from django import forms
from .models import arriendo

class FormsArriendo(forms.ModelForm):
    tipo_bicicleta = forms.CharField(min_length=2,max_length=15)
    periodo_arriendo = forms.DateField(widget=forms.DateInput(attrs={'type':'date'}))
    deposito_garantia = forms.CharField(min_length=2,max_length=15)


    class Meta:
        model = arriendo
        fields = ['tipo_bicicleta','periodo_arriendo','forma_pago','deposito_garantia']
        