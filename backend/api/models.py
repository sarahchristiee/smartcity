from django.db import models

class Locais(models.Model):
    local = models.CharField(max_length=255)

    def __str__(self):
        return self.local

class Responsaveis(models.Model):
    nome_responsavel = models.CharField(max_length=255)

    def __str__(self):
        return self.nome_responsavel

class Ambientes(models.Model):
    id_local= models.ForeignKey(Locais, on_delete=models.CASCADE)
    descricao = models.CharField(max_length=255)
    id_responsavel = models.ForeignKey(Responsaveis, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return self.descricao


class Sensores(models.Model):
    sensor = models.CharField(max_length=255) 
    mac_address = models.CharField(max_length=255) 
    unidade_med = models.CharField(max_length=255)
    longitude = models.FloatField()
    latitude = models.FloatField()
    status = models.BooleanField(default=False)
    id_ambiente = models.ForeignKey(Ambientes, on_delete=models.CASCADE)

    def __str__(self):
        return self.sensor


class Historico(models.Model):
    id_sensor = models.ForeignKey(Sensores, on_delete=models.CASCADE)
    valor = models.FloatField()
    timestamp = models.DateTimeField()

    def __str__(self):
        return f"{self.id_sensor.sensor} - {self.timestamp}"