from django import forms
from .models import productoReparación

class ProductoReparacionForm(forms.ModelForm):
    class Meta:
        model = productoReparación
        fields = ['nombreProductoReparación', 'descripciónProductoReparación', 'precioProductoReparación', 'cantidadEnStock']
        labels = {
            'nombreProductoReparación': 'Nombre',
            'descripciónProductoReparación': 'Descripción',
            'precioProductoReparación': 'Precio',
            'cantidadEnStock': 'Cantidad en Stock'
        }
        widgets = {
            'descripciónProductoReparación': forms.Textarea(attrs={'rows': 4}),
        }