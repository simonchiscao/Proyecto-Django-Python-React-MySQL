from django.contrib import admin
from .models import arriendo

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['usuario','tipo_bicicleta','periodo_arriendo','forma_pago','deposito_garantia']
admin.site.register(arriendo, ProyectoAdmin)