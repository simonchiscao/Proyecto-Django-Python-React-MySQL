from django import template

register = template.Library()

@register.filter
def seguimiento_class(value):
    if value == 'enrevisión':
        return 'en-revision'
    elif value == 'empaquetando':
        return 'empaquetando'
    elif value == 'enruta':
        return 'en-ruta'
    elif value == 'llegando':
        return 'llegando'
    elif value == 'entregado':
        return 'entregado'
    return ''