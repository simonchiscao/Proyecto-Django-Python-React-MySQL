from django import forms
from .models import reparación


class FormsReparación(forms.ModelForm):
    dia_reparación= forms.DateField(widget=forms.DateInput(attrs={'type':'date'}))
    hora_reparación =forms.CharField(min_length=2,max_length=15)
    problema_reparación = forms.CharField(min_length=2,max_length=100)
    class Meta:
        model = reparación
        fields = ['dia_reparación','hora_reparación','problema_reparación','email_usuario']
        