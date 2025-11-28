import pandas as pd
from django.core.management.base import BaseCommand
from django.db import transaction
from api.models import Responsaveis

class Command(BaseCommand):
    def add_arguments(self, parser):
        parser.add_argument("--arquivo", default="population/nomes.csv")
        parser.add_argument("--truncate", action="store_true")
        parser.add_argument("--update", action="store_true")

    @transaction.atomic
    def handle(self, *args, **options):
        df = pd.read_csv(options["arquivo"], encoding="utf-8-sig")
        df.columns = [c.strip().lower().lstrip("\ufeff") for c in df.columns]

        if options["truncate"]:
            Responsaveis.objects.all().delete()

        df["nome_responsavel"] = df["nome"].astype(str).str.strip()

        if options["update"]:
            criados = atualizados = 0
            for r in df.itertuples(index=False):
                _, created = Responsaveis.objects.update_or_create(
                    nome_responsavel=r.nome
                )
                criados += int(created)
                atualizados += (not created)
            self.stdout.write(self.style.SUCCESS(f"Criados: {criados} | Atualizados: {atualizados}"))
        else:
            objs = [Responsaveis(nome_responsavel=r.nome) for r in df.itertuples(index=False)]
            Responsaveis.objects.bulk_create(objs, ignore_conflicts=True)
            self.stdout.write(self.style.SUCCESS(f"Criados: {len(objs)}"))
