from django.contrib import admin
from .models import promociones

class ProyectoAdmin(admin.ModelAdmin):
    list_display = ['descripciónPromoción','imagenPromoción']
admin.site.register(promociones, ProyectoAdmin)