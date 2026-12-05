#!/usr/bin/env python3
"""Gera o catálogo da página «Sons de Moçambique» a partir de public/Músicas.

Correr da raiz do projecto, com ffmpeg instalado:  python3 scripts/gerar-musicas.py
Lê a duração e a forma da onda do próprio áudio; não altera nem apaga nenhum ficheiro original.
Música nova = uma linha nova em baixo.
"""
import array, json, os, re, subprocess, sys, unicodedata
from urllib.parse import quote

FFMPEG = os.environ.get("FFMPEG") or os.path.expanduser("~/.local/bin/ffmpeg")
ORIGEM = "public/Músicas"
CONVERTIDAS = "public/musicas-convertidas"  # os browsers não tocam .wma
CATALOGO = "src/app/sons-de-mocambique/faixas.json"
BARRAS = 260  # barras finas, como no SoundCloud

# (artista, álbum ou None, género ou None, pasta, [(título, ficheiro), …])
# O género só entra quando vem escrito no próprio ficheiro ou quando o Silva o diz.
GRUPOS = [
    ("Azagaia", "Cubaliwa", "Hip Hop", "Azagaia - Cubaliwa", [
        ("Calaste", "01 - Azagaia - Calaste.wma"),
        ("Cães de Raça (feat. Guto)", "02 -"),
        ("Maçonaria (feat. Guto e Banda Likute)", "03 -"),
        ("Começa em Ti (feat. Júlia Duarte)", "04 -"),
        ("ABC do Preconceito", "05 -"),
        ("Subir na Vida (feat. Kennedy Ribeiro)", "06 -"),
        ("Miss e Mister Moçambique (feat. Dama do Bling, Baka e Xixel Langa)", "07 -"),
        ("Wa Gaia (feat. Stewart Sukuma e Simão Nhacule)", "08 -"),
        ("Revolução Já (feat. Spirits Indignous e Tira Teimas)", "09 -"),
        ("Países do Medo (feat. Valete e MCK)", "10 -"),
        ("Carne de Canhão (feat. Hélio Bentes)", "11 -"),
        ("Homem Bomba (feat. Macross Maguguana e Miguel Cherba)", "12 -"),
        ("Minha Geração (feat. Ras Haitrm)", "13 -"),
    ]),
    ("Mr. Bow", "Story of My Life", "Afro Pop", "Mr. Bow/Story of My Life", [
        (t, f"18 {t}.mp3") for t in [
            "Story Of My Life", "Awuna Stress", "Balance", "Dede", "Família", "Follow Me (feat. Liloca)",
            "Hallelujah (feat. Dama do Bling, Anita Macuacua, Yazy & Marllen)", "Judy (feat. Ageno)", "Milena",
            "Nitaku Lwela", "Only You", "Qual É (feat. Julia Duarte)", "Sthandwa Sami (feat. Dj Tira)", "Te Amo",
            "Vanguekutekeli (feat. Theo from Mafikizolo)", "Whine Up (feat. Diamond Platnumz)",
        ]
    ] + [("Abanar (feat. LayLizzy)", "18 Mr bow- Abanar")]),
    ("Mr. Bow", "Mr. Romantic", "Marrabenta", "Mr. Bow/Mr. Romantic", [("Guilhermina", "03 Guilhermina.mp3")]),
    ("Mr. Bow", None, None, "Mr. Bow/Story of My Life", [("Va Navela", "Mr. Bow  Va Navela")]),
    ("Mr. Bow", None, None, "Musicas diversas", [("Ni Lava Wena", "Mr.Bow-NiLavaWena")]),
    ("Hermínio", None, None, "HERMINIO", [
        ("Nossa História", "12 - Nossa hostoria"),
        ("O Que Queres de Mim", "Herminio-O Que Queres"),
        ("Mulher do Povo", "Hermínio-MulherdoPovo(VídeoOficial)_84.mp3"),
        ("Wa Nsati", "Hermínio-WaNsatiVídeoByBetoJohns_162.mp3"),
    ]),
    ("Hermínio", None, "R&B/Trap", "HERMINIO", [("Wa Santhe", "Hermínio - Wa Santhe")]),
    ("Justino Ubakka", None, None, "UBAKA", [
        ("Wa Lissima (Com Prestígio)", "Justino_UBAKKA_-_Wa_lissima"),
        ("Wene (com Aniano Tamele)", "Justino_UBAKKA_-_Wene"),
        ("Entrego Tudo ao Pai", "Justino_UBAKKA__-_Entrego"),
        ("Se Eu Pudesse (com Preto)", "Justino_UBAKKA__-_Se_eu"),
        ("Xizoro (Tesoura)", "Justino_UBAKKA__-_Xizoro"),
        ("Cupido (feat. Cleyton David e Sidof Davi)", "Justino_Ubakka_Feat"),
        ("Limbambu (Costela)", "Justino_Ubakka___LIMBAMBU"),
        ("Ele Não Te Merece", "Ubaka-Ele_nao"),
    ]),
]

# Um ficheiro por artista na pasta «Musicas diversas»: (artista, título, ficheiro, género)
DIVERSAS = [
    ("Azagaia", "Soldados da Paz", "Azagaia_-_Soldados", None),
    ("Azagaia", "No Ano da Fome", "No Ano da Fome", None),
    ("Dama do Bling", "A Vida É uma Life", "DamadoBling-", None),
    ("DJ AD", "Buya Hi Tlanga (feat. António Marcos)", "DjADft", None),
    ("DJ Ardiles", "Festa de Família", "DjArdiles-Festa", None),
    ("DJ Ardiles", "Geração Solução", "Geração Solução", "Pandza"),
    ("Ell Puto e Mano Tsotsi", "Matilwene", "EllputoxManoTsotsi", None),
    ("Ghorwane", "Mussakaze (feat. DJ Ardiles)", "Mussakaze-", None),
    ("Hot Blaze", "Luta Forte", "HotBlaze-", None),
    ("Humberto Luís", "Estou com Ele", "HumbertoLuís-", None),
    ("Irmão Mbalua", "Culpado", "Culpado", "Afro Pop"),
    ("Jimmy Dludlu", "Male Ya Pepa (feat. Rhodalia Silvestre, Dx Nuvunga e Mano Tsotsi)", "JimmyDludlu", None),
    ("Killua", "Lirandzo Rha Mutxai", "Killua-LirandzoRhaMutxai(VideoOfficial)_20", None),
    ("Liloca", "Khetile Khetile", "Liloca-Khetile-Khetile_370", None),
    ("Liloca", "Utani Xuva", "Liloca-UtaniXuva", None),
    ("Lizha James", "Moral", "lizha_james_moral", None),
    ("Lourena Nhate", "Makateko", "LourenaNhate-", None),
    ("Mano Tsotsi e DJ Tarico", "Doce Vida", "ManoTsotsi&DjTarico", None),
    ("Marllen", "Khanimambo Dezember", "Marllen-KhanimamboDezember", None),
    ("McRoger", "Quem Diria (feat. Humberto Luís)", "McRogerft", None),
    ("Mr. Kuka", "Dá ou Não Dá", "MRKUKA", None),
    ("Neyma", "We Can Love", "Neyma-Wecanlove(VideoOficial)", None),
    ("Rhodalia Silvestre", "Wansati", "RhodaliaSilvestre", None),
    ("Rock Manuel", "Nikhensa a Xikwembo", "RockManuel-", None),
    ("Rockfellers", "Minha Vida", "Rockfellers-Minhavida_329", None),
    ("Scratch", "Vafambi Va Mussiya", "Scratch-Vafambivamussiya(VideobyCrBoyProd.)", None),
    ("Twenty Fingers", "Let's Go", "TwentyFingers-", None),
]
# Trazidas de /Volumes/Arquivo/MUSICAS para «Arquivo/<artista>»: (artista, título, ficheiro, género)
NOVAS = [
    ('Anita Macuacua', 'Xidossana', '0035Anita Macuacua - Xidossana [Prod. Kadu Groove Beat] (2017) [Songo9Dades].mp3', 'Pandza'),
    ('Banda Kakana', 'Xiluva', '0040 Xiluva.mp3', 'Alternativa'),
    ('Banda Kakana', 'Pokito', '0007 Pokito.mp3', 'Alternativa'),
    ('Banda Kakana', 'Mufolhe', '0036 Mufolhe.mp3', 'Alternativa'),
    ('Bander', 'Mazazas', 'Bander - Mazazas (ft.mp3', None),
    ('Denny OG', 'Niggaz com Style (feat. Dama do Bling)', 'DENNY OG ft Dama do Bling -NIGGAZ COM STYLE.mp3', 'Hip Hop'),
    ('Denny OG', 'Vamos Curtir Tonight', 'Dany OG- Vamos curtir to nigth.mp3', 'Hip Hop'),
    ('DJ Ardiles', 'Foto', 'Dj_Ardiles_=_Foto.mp3', None),
    ('DJ Tarico', 'Yaba Buluku', 'Dj Tarico - Yaba Buluku ft.mp3', None),
    ('G Pro', 'Amor Sem Limites', '09. 3H - Amor Sem Limites.mp3', 'Hip Hop'),
    ('Hermínio', 'Na Funga', 'Na Funga [Songo9Dades].mp3', 'Soul'),
    ('Hermínio', 'Wa Ni Fanela (feat. Humberto Luís)', 'Wa Ni Fanela [ www.Musicaboa.Net ].mp3', 'Soul'),
    ('Isabel Novella', 'Xonguile', 'Isabel Novella - Xonguile.mp3', 'Afro Soul'),
    ('Justino Ubakka', 'Dê-me Um Sinal', 'Justino Ubakka - De-me Um Sinal [ 2o19 ].mp3', 'Afro Soul'),
    ('Killua', 'Thlelela', 'Thlelela.mp3', 'Pop'),
    ('Killua', 'Xiluva', 'Killua_Xiluva(128k).m4a', None),
    ('Killua', 'Uswete', 'Killua_Uswete(128k).m4a', None),
    ('Killua', 'Eterno Amor', 'Killua_Eterno_Amor(128k).m4a', None),
    ('LayLizzy', 'Go (Do That)', 'Laylizzy - Go (Do That) [Vá _faça isso].mp3', 'Hip Hop'),
    ('Liloca', 'Tsova', 'Liloca - Tsova [ 2o17 ].mp3', 'Marrabenta'),
    ('Liloca', 'Yita Suka', 'Liloca - Yita Suka [Official Music Video].mp3', None),
    ('Liloca', 'Hoyo-Hoyo Maxaka', 'Liloca - Hoyo-Hoyo Maxaka [Official Video].mp3', None),
    ('Lizha James', 'Tsunela Nkata', 'Lizha James - Tsunela Nkata [Official Music Video].mp3', None),
    ('Lizha James', 'Ni Txati Mina', 'Lizha_James_-_Ni_Txati_Mina_(OFICIAL_VIDEO)_Envia_(NI_TXATIMINA--9202329)_para_84414(256k).mp3', None),
    ('Lourena Nhate', 'Auhembe', 'ourena Nhate - Auhembe.mp3', 'Marrabenta'),
    ('Lourena Nhate', 'Na Bonga Papa (com Ringo)', 'ena Nhate & Ringo - Na Mbonga Papa [Mozboa].mp3', None),
    ('Lourena Nhate', 'Ku Sasseka', 'Lourena_Nhate-_Ku_sasseka_(VIDEO_OFFICIAL)(256k).mp3', None),
    ('Marllen', 'Hi Good (Estamos Bem) (feat. Mr. Bow)', 'Marllen Feat. Mr Bow - Hi Good (Estamos Bem)  MAIS-NEWS (hearthis.at).mp3', 'Marrabenta'),
    ('Messias Maricoa', 'Desculpa', 'messias-maricoa-desculpa.mp3', 'Kizomba'),
    ('Messias Maricoa', 'Tou na Merda', 'Messias Maricoa - Tou na Merda (prod. by Fleep Beatz)  2018    ♫ MUSIC INTE.mp3', None),
    ('Mingas', 'Alrindzo', 'Mingas - Alrindzo.mp3', 'World'),
    ('Mingas', 'Mamana', '03 mingas - mamana.mp3', None),
    ('Mr. Bow', 'Lhe Mata', 'Mr Bow - Lhe Mata.mp3', 'Marrabenta'),
    ('Twenty Fingers', 'Mãe Grande', '01-mãe-grande.mp3', 'Kizomba'),
    ('Twenty Fingers', "I'm Sorry", 'twenty-fingers-im-sorry.mp3', 'Zouk'),
    ('Valdemiro José', 'Ela Disse Pra Mim (feat. Dikey)', 'valdemiro-josé-feat-dikey-ela-disse-pra-mim.mp3', 'Zouk'),
    ('Wazimbo', 'Makweru', 'Wazimbo - makweru.mp3', None),
    ('Baptista Panguana', 'Nipfuni', 'Baptista Panguane - Nipfuni.mp3', None),
    ('Baptista Panguana', 'Afambile', 'Baptista Panguane - Afambile.mp3', None),
    ('Baptista Panguana', 'Casa Dois', 'Baptista Panguane - CasadDois.mp3', None),
    ('Baptista Panguana', 'Nxaniseko', 'Baptista Panguane - Nxaniseko.mp3', None),
    ('Baptista Panguana', 'Awumuvoni', 'Baptista Panguane - Awumuvoni.mp3', None),
    ('Baptista Panguana', 'Alirhandru', 'Baptista Panguane - Alirhandru.mp3', None),
    ('Baptista Panguana', 'Nixikumile', 'Baptista Panguane - Nixikumile.mp3', None),
    ('Baptista Panguana', 'Buya Xiluva Xanga', 'Baptista Panguane - Buya xiluva xanga.mp3', None),
    ('Shellsy Baronet', 'Muita Areia', 'Shellsy Baronet - Muita Areia (Prod. Ellputo) [ 2o17 ].mp3', 'Kizomba'),
    ('Shellsy Baronet', 'Última Bolacha', 'Shellsy Baronet - Última Bolacha (Prod by DXN Beatz)  Mozboa  .mp3', 'R&B'),
    ('Filady', 'Ser Mãe (feat. Killua)', 'Ser Mãe(feat. Killua).mp3', 'Hip Hop'),
    ('Jeckcy', 'Vamos Conversar (feat. Dygo Boy)', 'Jeckcy Feat. Dygo Boy - Vamos Conversar (2017) [Songo9Dades].mp3', 'Kizomba'),
    ('Filomena Maricoa e Messias Maricoa', 'Dor de Cotovelo', 'Filomena%20Maricoa%20&%20Messias%20Maricoa%20-%20Dor%20de%20Cotovelo%20[%202o18%20].mp3', 'Zouk'),
    ('Killua', 'Uswete (com Constância Sitoe)', 'Killua_Uswete_dueto_Constância_Sitoe(128k).m4a', None),
    ('Mavundja', 'Nilangile Wena', 'Nilangile Wena.mp3', 'Soul'),
    ('Mavundja', 'Love Wami', 'Mavundja - Love Wami.mp3', 'Afro Pop'),
]
# Só entra a capa que é mesmo da música; as outras embutidas são logótipos de sites de descarga.
CAPAS = {"dj-ardiles-geracao-solucao"}


def limpo(texto):
    sem = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", sem.lower()).strip("-")


def achar(pasta, comeco):
    nfc = lambda s: unicodedata.normalize("NFC", s)
    nomes = sorted(os.listdir(os.path.join(ORIGEM, pasta)))
    exactos = [n for n in nomes if nfc(n) == nfc(comeco)]
    certos = exactos or [n for n in nomes if nfc(n).startswith(nfc(comeco)) and n.lower().endswith((".mp3", ".m4a", ".wma"))]
    assert certos, f"Não encontro «{comeco}» em {pasta}"
    certos.sort(key=lambda n: (not n.lower().endswith(".mp3"), n))
    return os.path.join(ORIGEM, pasta, certos[0])


def correr(*args):
    return subprocess.run([FFMPEG, "-v", "error", *args], check=True, capture_output=True).stdout


def onda(caminho):
    pcm = array.array("h", correr("-i", caminho, "-map", "0:a:0", "-ac", "1", "-ar", "4000", "-f", "s16le", "-"))
    assert len(pcm) > 4000, f"Sem áudio: {caminho}"
    passo = len(pcm) / BARRAS
    # Média (não o máximo): com o máximo as músicas altas ficam um bloco liso.
    medias = []
    for i in range(BARRAS):
        troco = pcm[int(i * passo):int((i + 1) * passo)]
        medias.append((sum(v * v for v in troco) / len(troco)) ** 0.5)
    teto = max(medias) or 1
    return round(len(pcm) / 4000), [max(4, round(100 * (m / teto) ** 1.6)) for m in medias]


def endereco(caminho):
    # Como o encodeURIComponent: o Next em produção dá 404 a um public/ pedido com %28 %29 %27 %21 %2A.
    return "/" + "/".join(quote(parte, safe="()!*'") for parte in caminho.split("/")[1:])


def main():
    lista = [(a, al, g, achar(p, f), t) for a, al, g, p, fs in GRUPOS for t, f in fs]
    lista += [(a, None, g, achar("Musicas diversas", f), t) for a, t, f, g in DIVERSAS]
    lista += [(a, None, g, achar(f"Arquivo/{a}", f), t) for a, t, f, g in NOVAS]
    faixas, vistos = [], set()
    for n, (artista, album, genero, caminho, titulo) in enumerate(lista, 1):
        id = limpo(f"{artista} {titulo}")
        assert id not in vistos and caminho not in vistos, f"Repetida: {id}"
        vistos |= {id, caminho}
        data = int(os.path.getmtime(caminho))
        if caminho.lower().endswith(".wma"):
            novo = f"{CONVERTIDAS}/{id}.m4a"
            if not os.path.exists(novo):
                os.makedirs(CONVERTIDAS, exist_ok=True)
                correr("-i", caminho, "-vn", "-map_metadata", "-1", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", novo)
            caminho = novo
        segundos, barras = onda(caminho)
        faixa = {"id": id, "titulo": titulo, "artista": artista, "album": album, "genero": genero,
                 "som": endereco(caminho), "segundos": segundos, "data": data, "onda": barras}
        if id in CAPAS:
            capa = f"public/capas-musicas/{id}.jpg"
            os.makedirs(os.path.dirname(capa), exist_ok=True)
            correr("-y", "-i", caminho, "-an", "-frames:v", "1", "-vf", "scale=400:-1", capa)
            faixa["capa"] = endereco(capa)
        faixas.append(faixa)
        print(f"{n:3}/{len(lista)} {artista} — {titulo}", file=sys.stderr)
    assert all(len(f["onda"]) == BARRAS and f["segundos"] > 30 for f in faixas)
    with open(CATALOGO, "w", encoding="utf-8") as saida:
        json.dump(faixas, saida, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(faixas)} faixas em {CATALOGO}")


if __name__ == "__main__":
    main()
