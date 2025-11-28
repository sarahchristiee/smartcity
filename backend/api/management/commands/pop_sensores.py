import pandas as pd
from django.core.management.base import BaseCommand
from django.db import transaction
from api.models import Sensores, Ambientes

class Command(BaseCommand):
    def add_arguments(self, parser):
        parser.add_argument("--arquivo", default="population/sensores.csv")
        parser.add_argument("--truncate", action="store_true")
        parser.add_argument("--update", action="store_true")

    @transaction.atomic
    def handle(self, *args, **options):
        df = pd.read_csv(options["arquivo"], encoding="utf-8-sig")
        df.columns = [c.strip().lower().lstrip("\ufeff") for c in df.columns]

        if options["truncate"]:
            Sensores.objects.all().delete()

        df["sensor"] = df["sensor"].astype(str).str.strip()
        df["mac_address"] = df["mac_address"].astype(str).str.strip()
        df["unidade_med"] = df["unidade_medida"].astype(str).str.strip()

        if options["update"]:
            criados = atualizados = 0
            for r in df.itertuples(index=False):
                _, created = Sensores.objects.update_or_create(
                    mac_address=r.mac_address,
                    defaults=dict(
                        sensor=r.sensor,
                        unidade_med=r.unidade_medida,
                        longitude=r.longitude,
                        latitude=r.latitude,
                        status=bool(r.status),
                        id_ambiente=Ambientes.objects.get(id=r.ambiente),
                    )
                )
                criados += int(created)
                atualizados += (not created)

            self.stdout.write(self.style.SUCCESS(
                f"Criados: {criados} | Atualizados: {atualizados}"
            ))
        else:
            objs = []
            for r in df.itertuples(index=False):
                objs.append(Sensores(
                    sensor=r.sensor,
                    mac_address=r.mac_address,
                    unidade_med=r.unidade_medida,
                    longitude=r.longitude,
                    latitude=r.latitude,
                    status=bool(r.status),
                    id_ambiente=Ambientes.objects.get(id=r.ambiente),
                ))
            Sensores.objects.bulk_create(objs, ignore_conflicts=True)
            self.stdout.write(self.style.SUCCESS(f"Criados: {len(objs)}"))
