/* ==========================================================================
   TAXAS EPIDEMIOLÓGICAS — MatClínica
   ==========================================================================
   Estrutura:
     - FORMULAS: objeto com os núcleos (cada um com formula, campos, etc.)
       Cada núcleo pode ter `derivacoes`, que herdam do núcleo e só
       sobrescrevem o que precisam.
     - O select de faixa mostra os núcleos (categoria) e, por baixo,
       as suas derivações.
     - A barra de pesquisa filtra por nome de núcleo, derivação ou
       categoria.
   ========================================================================== */


const FORMULAS = {

    // ======================================================================
    // MORBIDADE
    // ======================================================================

    incidencia: {
        nome: "Incidência",
        categoria: "Morbidade",
        descricao: "Casos novos numa população em risco, por período.",
        icone: "ri-bar-chart-2-line",
        campos: [
            { id: "casos_novos", label: "Casos novos", icone: "ri-add-circle-line", unidade: "" },
            { id: "populacao",   label: "População",   icone: "ri-group-line",       unidade: "hab.", total: true }
        ],
        formula: (v) => (v.casos_novos / v.populacao) * v.multiplicador,
        expressao: (m) => `Incidência = (Casos novos ÷ População) × ${formatarNumero(m)}`,
        descricaoFormula: "Número de casos novos por cada N habitantes no período.",
        interpretar: (r, m) => `Ocorrem aproximadamente ${r} casos novos por cada ${formatarNumero(m)} habitantes.`,
        artigoRotulo: "da população",
        derivacoes: [
            {
                chave: "acumulada",
                nome: "Incidência Acumulada",
                descricao: "Risco de adoecer num período definido.",
                rotulos: { casos_novos: "Casos novos", populacao: "População em risco" },
                multiplicador: 100, usaMultiplicador: false,
                artigoRotulo: "da população em risco",
                interpretar: (r) => `Cerca de ${r}% da população em risco adoeceram no período.`
            },
            {
                chave: "densidade",
                nome: "Densidade de Incidência",
                descricao: "Casos novos por pessoa-tempo de seguimento.",
                rotulos: { casos_novos: "Casos novos", populacao: "Pessoa-tempo" },
                multiplicador: 1000,
                artigoRotulo: "do pessoa-tempo",
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} casos novos por cada ${formatarNumero(m)} pessoa-anos.`
            },
            {
                chave: "causa",
                nome: "Incidência por Causa",
                descricao: "Casos novos de uma causa específica.",
                rotulos: { casos_novos: "Casos novos da causa", populacao: "População em risco" },
                artigoRotulo: "da população em risco",
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} casos novos dessa causa por cada ${formatarNumero(m)} habitantes em risco.`
            },
            {
                chave: "idade",
                nome: "Incidência por Idade",
                descricao: "Casos novos numa faixa etária específica.",
                rotulos: { casos_novos: "Casos novos na faixa", populacao: "População da faixa" },
                artigoRotulo: "da faixa etária",
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} casos novos por cada ${formatarNumero(m)} habitantes dessa faixa etária.`
            },
            {
                chave: "sexo",
                nome: "Incidência por Sexo",
                descricao: "Casos novos num sexo específico.",
                rotulos: { casos_novos: "Casos novos do sexo", populacao: "População do sexo" },
                artigoRotulo: "da população desse sexo",
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} casos novos por cada ${formatarNumero(m)} habitantes desse sexo.`
            }
        ]
    },

    prevalencia: {
        nome: "Prevalência",
        categoria: "Morbidade",
        descricao: "Casos existentes numa população num dado momento.",
        icone: "ri-pie-chart-line",
        campos: [
            { id: "casos_existentes", label: "Casos existentes", icone: "ri-user-search-line", unidade: "" },
            { id: "populacao",        label: "População",        icone: "ri-group-line",       unidade: "hab.", total: true }
        ],
        formula: (v) => (v.casos_existentes / v.populacao) * v.multiplicador,
        expressao: (m) => `Prevalência = (Casos existentes ÷ População) × ${formatarNumero(m)}`,
        descricaoFormula: "Proporção de casos existentes por cada N habitantes.",
        interpretar: (r, m) => `Existem aproximadamente ${r} casos por cada ${formatarNumero(m)} habitantes.`,
        artigoRotulo: "da população",
        derivacoes: [
            {
                chave: "periodo",
                nome: "Prevalência de Período",
                descricao: "Casos existentes durante um intervalo de tempo.",
                rotulos: { casos_existentes: "Casos no período", populacao: "População" },
                interpretar: (r, m) => `Existem aproximadamente ${r} casos por cada ${formatarNumero(m)} habitantes no período.`
            },
            {
                chave: "causa",
                nome: "Prevalência por Causa",
                descricao: "Casos existentes de uma causa específica.",
                rotulos: { casos_existentes: "Casos existentes da causa", populacao: "População" },
                interpretar: (r, m) => `Existem aproximadamente ${r} casos dessa causa por cada ${formatarNumero(m)} habitantes.`
            },
            {
                chave: "idade",
                nome: "Prevalência por Idade",
                descricao: "Casos existentes numa faixa etária específica.",
                rotulos: { casos_existentes: "Casos existentes na faixa", populacao: "População da faixa" },
                artigoRotulo: "da faixa etária",
                interpretar: (r, m) => `Existem aproximadamente ${r} casos por cada ${formatarNumero(m)} habitantes dessa faixa etária.`
            }
        ]
    },

    taxa_ataque: {
        nome: "Taxa de Ataque",
        categoria: "Morbidade",
        descricao: "Proporção de pessoas expostas que adoeceram num surto.",
        icone: "ri-virus-line",
        campos: [
            { id: "casos",    label: "Casos",    icone: "ri-user-search-line", unidade: "" },
            { id: "expostos", label: "Expostos", icone: "ri-group-line",       unidade: "", total: true }
        ],
        formula: (v) => (v.casos / v.expostos) * 100,
        expressao: () => `Taxa de ataque = (Casos ÷ Expostos) × 100`,
        descricaoFormula: "Percentagem de pessoas expostas que desenvolveram a doença.",
        interpretar: (r) => `Cerca de ${r}% dos expostos adoeceram.`,
        usaMultiplicador: false,
        artigoRotulo: "dos expostos",
        derivacoes: [
            {
                chave: "secundaria",
                nome: "Taxa de Ataque Secundária",
                descricao: "Casos entre contactos de casos conhecidos.",
                rotulos: { casos: "Casos secundários", expostos: "Contactos em risco" },
                artigoRotulo: "dos contactos",
                interpretar: (r) => `Cerca de ${r}% dos contactos em risco adoeceram.`
            }
        ]
    },

    // ======================================================================
    // NATALIDADE E FECUNDIDADE
    // ======================================================================

    natalidade: {
        nome: "Taxa Bruta de Natalidade",
        categoria: "Natalidade",
        descricao: "Nados vivos por mil habitantes, por ano.",
        icone: "ri-baby-line",
        campos: [
            { id: "nados_vivos", label: "Nados vivos", icone: "ri-user-add-line", unidade: "" },
            { id: "populacao",   label: "População",   icone: "ri-group-line",    unidade: "hab.", total: true }
        ],
        formula: (v) => (v.nados_vivos / v.populacao) * 1000,
        expressao: () => `TBN = (Nados vivos ÷ População) × 1 000`,
        descricaoFormula: "Número de nascidos vivos por 1 000 habitantes no ano.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} nascidos vivos por cada 1 000 habitantes.`,
        usaMultiplicador: false,
        unidadeTexto: "‰",
        artigoRotulo: "da população",
        derivacoes: []
    },

    fecundidade: {
        nome: "Fecundidade Geral",
        categoria: "Natalidade",
        descricao: "Nados vivos por mil mulheres em idade fértil (15–49 anos).",
        icone: "ri-women-line",
        campos: [
            { id: "nados_vivos",    label: "Nados vivos",    icone: "ri-user-add-line", unidade: "" },
            { id: "mulheres_15_49", label: "Mulheres 15–49", icone: "ri-women-line",    unidade: "", total: true }
        ],
        formula: (v) => (v.nados_vivos / v.mulheres_15_49) * 1000,
        expressao: () => `TFG = (Nados vivos ÷ Mulheres 15–49) × 1 000`,
        descricaoFormula: "Número de nados vivos por 1 000 mulheres em idade fértil.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} nados vivos por cada 1 000 mulheres em idade fértil.`,
        usaMultiplicador: false,
        unidadeTexto: "‰",
        artigoRotulo: "das mulheres em idade fértil",
        derivacoes: [
            {
                chave: "especifica",
                nome: "Fecundidade Específica",
                descricao: "Nados vivos por mil mulheres numa faixa etária específica.",
                rotulos: { nados_vivos: "Nados vivos na faixa", mulheres_15_49: "Mulheres na faixa" },
                artigoRotulo: "das mulheres dessa faixa etária",
                interpretar: (r) => `Ocorrem aproximadamente ${r} nados vivos por cada 1 000 mulheres dessa faixa etária.`
            }
        ]
    },

    fecundidade_total: {
        nome: "Fecundidade Total",
        categoria: "Natalidade",
        descricao: "Número médio de filhos por mulher ao fim do período reprodutivo.",
        icone: "ri-user-heart-line",
        campos: [
            { id: "soma_tef",  label: "Soma das TEF",     icone: "ri-calculator-line", unidade: "" },
            { id: "amplitude", label: "Amplitude etária", icone: "ri-calendar-line",   unidade: "anos", total: true }
        ],
        formula: (v) => v.soma_tef * v.amplitude,
        expressao: () => `TFT = Soma das Taxas Específicas de Fecundidade × Amplitude etária`,
        descricaoFormula: "Número médio de filhos por mulher ao final do período reprodutivo. Valores < 2,1 indicam fecundidade insuficiente para reposição populacional.",
        interpretar: (r) => `A fecundidade total é de ${r} filhos por mulher. ${r < 2.1 ? "Abaixo do nível de reposição populacional (2,1)." : "Acima do nível de reposição populacional (2,1)."}`,
        usaMultiplicador: false,
        unidadeTexto: "filhos/mulher",
        artigoRotulo: "das mulheres",
        derivacoes: []
    },

    // ======================================================================
    // MORTALIDADE GERAL
    // ======================================================================

    mortalidade: {
        nome: "Mortalidade Geral",
        categoria: "Mortalidade Geral",
        descricao: "Óbitos numa população, por período.",
        icone: "ri-skull-2-line",
        campos: [
            { id: "obitos",    label: "Óbitos",    icone: "ri-heart-3-line", unidade: "" },
            { id: "populacao", label: "População", icone: "ri-group-line",   unidade: "hab.", total: true }
        ],
        formula: (v) => (v.obitos / v.populacao) * v.multiplicador,
        expressao: (m) => `Mortalidade geral = (Óbitos ÷ População) × ${formatarNumero(m)}`,
        descricaoFormula: "Número de óbitos por cada N habitantes no período.",
        interpretar: (r, m) => `Ocorrem aproximadamente ${r} óbitos por cada ${formatarNumero(m)} habitantes.`,
        artigoRotulo: "da população",
        derivacoes: [
            {
                chave: "causa",
                nome: "Mortalidade por Causa",
                descricao: "Óbitos por uma causa específica na população.",
                rotulos: { obitos: "Óbitos pela causa", populacao: "População" },
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} óbitos por essa causa por cada ${formatarNumero(m)} habitantes.`
            },
            {
                chave: "causa_externa",
                nome: "Mortalidade por Causas Externas",
                descricao: "Óbitos por acidentes, violências e outras causas externas.",
                rotulos: { obitos: "Óbitos por causas externas", populacao: "População" },
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} óbitos por causas externas por cada ${formatarNumero(m)} habitantes.`
            },
            {
                chave: "idade",
                nome: "Mortalidade por Idade",
                descricao: "Óbitos numa faixa etária específica.",
                rotulos: { obitos: "Óbitos na faixa", populacao: "População da faixa" },
                artigoRotulo: "da faixa etária",
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} óbitos por cada ${formatarNumero(m)} habitantes dessa faixa etária.`
            },
            {
                chave: "sexo",
                nome: "Mortalidade por Sexo",
                descricao: "Óbitos num sexo específico.",
                rotulos: { obitos: "Óbitos do sexo", populacao: "População do sexo" },
                artigoRotulo: "da população desse sexo",
                interpretar: (r, m) => `Ocorrem aproximadamente ${r} óbitos por cada ${formatarNumero(m)} habitantes desse sexo.`
            },
            {
                chave: "proporcional",
                nome: "Mortalidade Proporcional",
                descricao: "Peso de uma causa no total de óbitos.",
                rotulos: { obitos: "Óbitos pela causa", populacao: "Óbitos totais" },
                multiplicador: 100, usaMultiplicador: false,
                artigoRotulo: "dos óbitos totais",
                interpretar: (r) => `Cerca de ${r}% de todos os óbitos devem-se a essa causa.`
            },
            {
                chave: "swaroop",
                nome: "Razão de Swaroop-Uemura",
                descricao: "Proporção de óbitos em ≥50 anos.",
                rotulos: { obitos: "Óbitos ≥50 anos", populacao: "Óbitos totais" },
                multiplicador: 100, usaMultiplicador: false,
                artigoRotulo: "dos óbitos totais",
                interpretar: (r) => `Cerca de ${r}% dos óbitos ocorreram em pessoas com 50 anos ou mais.`
            }
        ]
    },

    // ======================================================================
    // MORTALIDADE INFANTIL E PERINATAL
    // ======================================================================

    mortalidade_infantil: {
        nome: "Mortalidade Infantil",
        categoria: "Mortalidade Infantil",
        descricao: "Óbitos de crianças < 1 ano por 1 000 nados vivos.",
        icone: "ri-emotion-sad-line",
        campos: [
            { id: "obitos",      label: "Óbitos < 1 ano", icone: "ri-heart-3-line",  unidade: "" },
            { id: "nados_vivos", label: "Nados vivos",    icone: "ri-user-add-line", unidade: "", total: true }
        ],
        formula: (v) => (v.obitos / v.nados_vivos) * 1000,
        expressao: () => `MI = (Óbitos < 1 ano ÷ Nados vivos) × 1 000`,
        descricaoFormula: "Óbitos de crianças com menos de 1 ano por 1 000 nados vivos.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos infantis por cada 1 000 nados vivos.`,
        usaMultiplicador: false,
        unidadeTexto: "‰",
        artigoRotulo: "dos nados vivos",
        derivacoes: [
            {
                chave: "neonatal",
                nome: "Mortalidade Neonatal",
                descricao: "Óbitos de 0 a 27 dias por 1 000 nados vivos.",
                rotulos: { obitos: "Óbitos neonatais", nados_vivos: "Nados vivos" },
                interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos neonatais por cada 1 000 nados vivos.`
            },
            {
                chave: "neonatal_precoce",
                nome: "Mortalidade Neonatal Precoce",
                descricao: "Óbitos de 0 a 6 dias por 1 000 nados vivos.",
                rotulos: { obitos: "Óbitos 0–6 dias", nados_vivos: "Nados vivos" },
                interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos neonatais precoces por cada 1 000 nados vivos.`
            },
            {
                chave: "neonatal_tardia",
                nome: "Mortalidade Neonatal Tardia",
                descricao: "Óbitos de 7 a 27 dias por 1 000 nados vivos.",
                rotulos: { obitos: "Óbitos 7–27 dias", nados_vivos: "Nados vivos" },
                interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos neonatais tardios por cada 1 000 nados vivos.`
            },
            {
                chave: "pos_neonatal",
                nome: "Mortalidade Pós-neonatal",
                descricao: "Óbitos de 28 dias a <1 ano por 1 000 nados vivos.",
                rotulos: { obitos: "Óbitos pós-neonatais", nados_vivos: "Nados vivos" },
                interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos pós-neonatais por cada 1 000 nados vivos.`
            },
            {
                chave: "menores_5",
                nome: "Mortalidade em <5 anos",
                descricao: "Óbitos em crianças com menos de 5 anos por 1 000 nados vivos.",
                rotulos: { obitos: "Óbitos < 5 anos", nados_vivos: "Nados vivos" },
                interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos em menores de 5 anos por cada 1 000 nados vivos.`
            }
        ]
    },

    mortalidade_perinatal: {
        nome: "Mortalidade Perinatal",
        categoria: "Mortalidade Infantil",
        descricao: "Óbitos fetais ≥22 semanas + neonatais <7 dias por 1 000 nados vivos.",
        icone: "ri-heart-pulse-line",
        campos: [
            { id: "obitos_perinatais", label: "Óbitos perinatais", icone: "ri-heart-3-line",  unidade: "" },
            { id: "nados_vivos",       label: "Nados vivos",       icone: "ri-user-add-line", unidade: "", total: true }
        ],
        formula: (v) => (v.obitos_perinatais / v.nados_vivos) * 1000,
        expressao: () => `Mortalidade perinatal = (Óbitos perinatais ÷ Nados vivos) × 1 000`,
        descricaoFormula: "Óbitos fetais ≥22 semanas mais óbitos neonatais <7 dias, por 1 000 nados vivos.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos perinatais por cada 1 000 nados vivos.`,
        usaMultiplicador: false,
        unidadeTexto: "‰",
        artigoRotulo: "dos nados vivos",
        derivacoes: []
    },

    mortalidade_fetal: {
        nome: "Mortalidade Fetal",
        categoria: "Mortalidade Infantil",
        descricao: "Óbitos fetais ≥22 semanas por 1 000 nados vivos.",
        icone: "ri-heart-broken-line",
        campos: [
            { id: "obitos_fetais", label: "Óbitos fetais", icone: "ri-heart-3-line",  unidade: "" },
            { id: "nados_vivos",   label: "Nados vivos",   icone: "ri-user-add-line", unidade: "", total: true }
        ],
        formula: (v) => (v.obitos_fetais / v.nados_vivos) * 1000,
        expressao: () => `Mortalidade fetal = (Óbitos fetais ÷ Nados vivos) × 1 000`,
        descricaoFormula: "Óbitos fetais ≥22 semanas por 1 000 nados vivos.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos fetais por cada 1 000 nados vivos.`,
        usaMultiplicador: false,
        unidadeTexto: "‰",
        artigoRotulo: "dos nados vivos",
        derivacoes: []
    },

    
        // ======================================================================
    // MORTALIDADE MATERNA
    // ======================================================================

    mortalidade_materna: {
        nome: "Razão de Mortalidade Materna",
        categoria: "Mortalidade Materna",
        descricao: "Óbitos maternos por 100 000 nados vivos.",
        icone: "ri-parent-line",
        campos: [
            { id: "obitos_maternos", label: "Óbitos maternos", icone: "ri-heart-3-line",  unidade: "" },
            { id: "nados_vivos",     label: "Nados vivos",     icone: "ri-user-add-line", unidade: "", total: true }
        ],
        formula: (v) => (v.obitos_maternos / v.nados_vivos) * 100000,
        expressao: () => `RMM = (Óbitos maternos ÷ Nados vivos) × 100 000`,
        descricaoFormula: "Óbitos maternos por 100 000 nados vivos.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos maternos por cada 100 000 nados vivos.`,
        usaMultiplicador: false,
        unidadeTexto: "por 100 000 NV",
        artigoRotulo: "dos nados vivos",
        derivacoes: [
            {
                chave: "mulheres_15_49",
                nome: "Taxa de Mortalidade Materna",
                descricao: "Óbitos maternos por 100 000 mulheres em idade fértil (15–49).",
                rotulos: { obitos_maternos: "Óbitos maternos", nados_vivos: "Mulheres 15–49" },
                artigoRotulo: "das mulheres em idade fértil",
                interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos maternos por cada 100 000 mulheres em idade fértil.`
            }
        ]
    },

    // ======================================================================
    // LETALIDADE
    // ======================================================================

    letalidade: {
        nome: "Letalidade",
        categoria: "Letalidade",
        descricao: "Proporção de óbitos entre os casos da doença.",
        icone: "ri-zoom-in-line",
        campos: [
            { id: "obitos", label: "Óbitos", icone: "ri-heart-3-line",     unidade: "" },
            { id: "casos",  label: "Casos",  icone: "ri-user-search-line", unidade: "", total: true }
        ],
        formula: (v) => (v.obitos / v.casos) * 100,
        expressao: () => `Letalidade = (Óbitos ÷ Casos) × 100`,
        descricaoFormula: "Percentagem de casos que evoluem para óbito.",
        interpretar: (r) => `Cerca de ${r}% dos casos evoluem para óbito.`,
        usaMultiplicador: false,
        artigoRotulo: "dos casos",
        derivacoes: [
            {
                chave: "infeccao",
                nome: "Mortalidade entre Infetados",
                descricao: "Óbitos entre os infetados confirmados.",
                rotulos: { obitos: "Óbitos", casos: "Infetados" },
                artigoRotulo: "dos infetados",
                interpretar: (r) => `Cerca de ${r}% dos infetados confirmados evoluem para óbito.`
            },
            {
                chave: "causa",
                nome: "Letalidade por Causa",
                descricao: "Óbitos entre os casos de uma causa específica.",
                rotulos: { obitos: "Óbitos pela causa", casos: "Casos da causa" },
                artigoRotulo: "dos casos dessa causa",
                interpretar: (r) => `Cerca de ${r}% dos casos dessa causa evoluem para óbito.`
            },
            {
                chave: "hospitalar",
                nome: "Letalidade Hospitalar",
                descricao: "Óbitos entre os internados.",
                rotulos: { obitos: "Óbitos hospitalares", casos: "Internados" },
                artigoRotulo: "dos internados",
                interpretar: (r) => `Cerca de ${r}% dos internados evoluem para óbito.`
            }
        ]
    },

    // ======================================================================
    // DEMOGRAFIA
    // ======================================================================

    razao_masculinidade: {
        nome: "Razão de Masculinidade",
        categoria: "Demografia",
        descricao: "Homens por cada 100 mulheres.",
        icone: "ri-men-line",
        campos: [
            { id: "homens",   label: "Homens",   icone: "ri-men-line",   unidade: "" },
            { id: "mulheres", label: "Mulheres", icone: "ri-women-line", unidade: "", total: true }
        ],
        formula: (v) => (v.homens / v.mulheres) * 100,
        expressao: () => `Razão de masculinidade = (Homens ÷ Mulheres) × 100`,
        descricaoFormula: "Número de homens por cada 100 mulheres.",
        interpretar: (r) => `Existem aproximadamente ${r} homens por cada 100 mulheres.`,
        usaMultiplicador: false,
        artigoRotulo: "das mulheres",
        derivacoes: []
    },

    crescimento_vegetativo: {
        nome: "Crescimento Vegetativo",
        categoria: "Demografia",
        descricao: "Diferença entre nados vivos e óbitos por mil habitantes.",
        icone: "ri-line-chart-line",
        campos: [
            { id: "nados_vivos", label: "Nados vivos", icone: "ri-user-add-line", unidade: "" },
            { id: "obitos",      label: "Óbitos",      icone: "ri-heart-3-line",  unidade: "" },
            { id: "populacao",   label: "População",   icone: "ri-group-line",    unidade: "hab.", total: true }
        ],
        formula: (v) => ((v.nados_vivos - v.obitos) / v.populacao) * 1000,
        expressao: () => `CV = ((Nados vivos − Óbitos) ÷ População) × 1 000`,
        descricaoFormula: "Taxa de crescimento vegetativo por 1 000 habitantes no ano.",
        interpretar: (r) => `O crescimento vegetativo é de aproximadamente ${r} por cada 1 000 habitantes.`,
        usaMultiplicador: false,
        unidadeTexto: "‰",
        artigoRotulo: "da população",
        derivacoes: []
    },

    envelhecimento: {
        nome: "Índice de Envelhecimento",
        categoria: "Demografia",
        descricao: "Idosos (≥65) por 100 jovens (<15).",
        icone: "ri-user-settings-line",
        campos: [
            { id: "idosos", label: "População ≥65 anos", icone: "ri-user-line", unidade: "" },
            { id: "jovens", label: "População <15 anos", icone: "ri-user-line", unidade: "", total: true }
        ],
        formula: (v) => (v.idosos / v.jovens) * 100,
        expressao: () => `Índice de envelhecimento = (População ≥65 ÷ População <15) × 100`,
        descricaoFormula: "Relação entre idosos e jovens na população.",
        interpretar: (r) => `Existem aproximadamente ${r} idosos por cada 100 jovens.`,
        usaMultiplicador: false,
        artigoRotulo: "dos jovens",
        derivacoes: []
    },

    dependencia: {
        nome: "Índice de Dependência",
        categoria: "Demografia",
        descricao: "População dependente (0–14 e ≥65) por 100 em idade ativa (15–64).",
        icone: "ri-scales-3-line",
        campos: [
            { id: "dependentes",  label: "População dependente",    icone: "ri-group-line", unidade: "" },
            { id: "idade_ativa",  label: "População 15–64",         icone: "ri-group-line", unidade: "", total: true }
        ],
        formula: (v) => (v.dependentes / v.idade_ativa) * 100,
        expressao: () => `Índice de dependência = (Dependentes ÷ População 15–64) × 100`,
        descricaoFormula: "Número de dependentes por cada 100 pessoas em idade ativa.",
        interpretar: (r) => `Existem aproximadamente ${r} dependentes por cada 100 pessoas em idade ativa.`,
        usaMultiplicador: false,
        artigoRotulo: "da população em idade ativa",
        derivacoes: []
    },

    // ======================================================================
    // INDICADORES COMPLEMENTARES
    // ======================================================================

    apvp: {
        nome: "Anos Potenciais de Vida Perdidos",
        categoria: "Indicadores",
        descricao: "Anos que deixaram de ser vividos por morte prematura.",
        icone: "ri-hourglass-line",
        campos: [
            { id: "obitos",            label: "Óbitos",                icone: "ri-heart-3-line",  unidade: "" },
            { id: "idade_esperada",    label: "Idade esperada",        icone: "ri-calendar-line", unidade: "anos" },
            { id: "idade_media_obito", label: "Idade média ao óbito",  icone: "ri-user-line",     unidade: "anos", total: true }
        ],
        formula: (v) => v.obitos * (v.idade_esperada - v.idade_media_obito),
        expressao: () => `APVP = Óbitos × (Idade esperada − Idade média ao óbito)`,
        descricaoFormula: "Estimativa dos anos de vida perdidos por mortes prematuras.",
        interpretar: (r) => `Estima-se um total de ${r} anos potenciais de vida perdidos.`,
        usaMultiplicador: false,
        unidadeTexto: "anos",
        artigoRotulo: "dos óbitos",
        derivacoes: []
    },

    esperanca_vida: {
        nome: "Esperança Média de Vida",
        categoria: "Indicadores",
        descricao: "Estimativa de anos de vida restantes a uma idade.",
        icone: "ri-calendar-check-line",
        campos: [
            { id: "soma_anos", label: "Soma de anos vividos", icone: "ri-calculator-line", unidade: "" },
            { id: "sobreviventes", label: "Sobreviventes",    icone: "ri-user-line",       unidade: "", total: true }
        ],
        formula: (v) => v.soma_anos / v.sobreviventes,
        expressao: () => `eₓ = Soma de anos vividos ÷ Sobreviventes`,
        descricaoFormula: "Número médio de anos que uma pessoa numa dada idade ainda espera viver.",
        interpretar: (r) => `A esperança média de vida é de aproximadamente ${r} anos.`,
        usaMultiplicador: false,
        unidadeTexto: "anos",
        artigoRotulo: "dos sobreviventes",
        derivacoes: []
    },

    // ======================================================================
    // TAXAS ESPECÍFICAS DE MORBIDADE
    // ======================================================================

    incidencia_cancer: {
        nome: "Incidência de Cancro",
        categoria: "Específicas",
        descricao: "Novos casos de cancro por 100 000 habitantes, por ano.",
        icone: "ri-microscope-line",
        campos: [
            { id: "casos_novos", label: "Casos novos de cancro", icone: "ri-add-circle-line", unidade: "" },
            { id: "populacao",   label: "População",             icone: "ri-group-line",       unidade: "hab.", total: true }
        ],
        formula: (v) => (v.casos_novos / v.populacao) * 100000,
        expressao: () => `Incidência de cancro = (Casos novos ÷ População) × 100 000`,
        descricaoFormula: "Casos novos de cancro por 100 000 habitantes no ano.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} casos novos de cancro por cada 100 000 habitantes.`,
        usaMultiplicador: false,
        unidadeTexto: "por 100 000 hab.",
        artigoRotulo: "da população",
        derivacoes: []
    },

    mortalidade_cancer: {
        nome: "Mortalidade por Cancro",
        categoria: "Específicas",
        descricao: "Óbitos por cancro por 100 000 habitantes, por ano.",
        icone: "ri-microscope-line",
        campos: [
            { id: "obitos",    label: "Óbitos por cancro", icone: "ri-heart-3-line", unidade: "" },
            { id: "populacao", label: "População",         icone: "ri-group-line",   unidade: "hab.", total: true }
        ],
        formula: (v) => (v.obitos / v.populacao) * 100000,
        expressao: () => `Mortalidade por cancro = (Óbitos ÷ População) × 100 000`,
        descricaoFormula: "Óbitos por cancro por 100 000 habitantes no ano.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos por cancro por cada 100 000 habitantes.`,
        usaMultiplicador: false,
        unidadeTexto: "por 100 000 hab.",
        artigoRotulo: "da população",
        derivacoes: []
    },

    mortalidade_cardiovascular: {
        nome: "Mortalidade Cardiovascular",
        categoria: "Específicas",
        descricao: "Óbitos por doenças cardiovasculares por 100 000 habitantes.",
        icone: "ri-heart-pulse-line",
        campos: [
            { id: "obitos",    label: "Óbitos cardiovasculares", icone: "ri-heart-3-line", unidade: "" },
            { id: "populacao", label: "População",               icone: "ri-group-line",   unidade: "hab.", total: true }
        ],
        formula: (v) => (v.obitos / v.populacao) * 100000,
        expressao: () => `Mortalidade cardiovascular = (Óbitos ÷ População) × 100 000`,
        descricaoFormula: "Óbitos por doenças cardiovasculares por 100 000 habitantes.",
        interpretar: (r) => `Ocorrem aproximadamente ${r} óbitos cardiovasculares por cada 100 000 habitantes.`,
        usaMultiplicador: false,
        unidadeTexto: "por 100 000 hab.",
        artigoRotulo: "da população",
        derivacoes: []
    },

    prevalencia_hipertensao: {
        nome: "Prevalência de Hipertensão",
        categoria: "Específicas",
        descricao: "Adultos hipertensos por 100 adultos.",
        icone: "ri-heart-pulse-line",
        campos: [
            { id: "hipertensos", label: "Adultos hipertensos", icone: "ri-user-search-line", unidade: "" },
            { id: "adultos",     label: "Adultos",             icone: "ri-group-line",       unidade: "", total: true }
        ],
        formula: (v) => (v.hipertensos / v.adultos) * 100,
        expressao: () => `Prevalência de hipertensão = (Hipertensos ÷ Adultos) × 100`,
        descricaoFormula: "Percentagem de adultos hipertensos.",
        interpretar: (r) => `Cerca de ${r}% dos adultos são hipertensos.`,
        usaMultiplicador: false,
        artigoRotulo: "dos adultos",
        derivacoes: []
    },

    prevalencia_diabetes: {
        nome: "Prevalência de Diabetes",
        categoria: "Específicas",
        descricao: "Adultos diabéticos por 100 adultos.",
        icone: "ri-drop-line",
        campos: [
            { id: "diabeticos", label: "Adultos diabéticos", icone: "ri-user-search-line", unidade: "" },
            { id: "adultos",    label: "Adultos",            icone: "ri-group-line",       unidade: "", total: true }
        ],
        formula: (v) => (v.diabeticos / v.adultos) * 100,
        expressao: () => `Prevalência de diabetes = (Diabéticos ÷ Adultos) × 100`,
        descricaoFormula: "Percentagem de adultos diabéticos.",
        interpretar: (r) => `Cerca de ${r}% dos adultos são diabéticos.`,
        usaMultiplicador: false,
        artigoRotulo: "dos adultos",
        derivacoes: []
    }

};



/* ==========================================================================
   >>> FIM DA ZONA DE FÓRMULAS <<<
   ========================================================================== */


// --------------------------------------------------------------------------
// MULTIPLICADORES DISPONÍVEIS
// --------------------------------------------------------------------------
const MULTIPLICADORES = [
    { valor: 100,   label: "10¹ • 100",    recomendado: false },
    { valor: 1000,  label: "10² • 1 000",  recomendado: true  },
    { valor: 10000, label: "10³ • 10 000", recomendado: false }
];


// --------------------------------------------------------------------------
// ESTADO
// --------------------------------------------------------------------------
let faixaAtual = null;           // { chave, nucleo, derivacao, cfg } — resolvido
let multiplicadorAtual = 1000;
let resultadoAtual = null;
let pesquisaAtual = "";          // termo atual da pesquisa


// --------------------------------------------------------------------------
// HELPERS
// --------------------------------------------------------------------------
function formatarNumero(n) {
    return Number(n).toLocaleString("pt-PT");
}

function lerNumero(input) {
    if (!input) return NaN;
    let raw = String(input.value).trim();
    if (raw === "") return NaN;
    raw = raw.replace(/\s+/g, "").replace(",", ".");
    const n = Number(raw);
    return isFinite(n) ? n : NaN;
}

function simboloUnidade(multiplicador) {
    if (!multiplicador) return "%";
    return multiplicador >= 1000 ? "‰" : "%";
}

function resolverUnidade(cfg, m) {
    if (cfg.unidadeTexto) return cfg.unidadeTexto;
    const usaMulti = cfg.usaMultiplicador !== false;
    if (!usaMulti) return "%";
    return simboloUnidade(m);
}

function formatarDecimal(n) {
    const arredondado = Number(n.toFixed(2));
    return String(arredondado);
}

/**
 * Resolve uma faixa a partir de uma chave composta:
 *  - "incidencia"           → { nucleo: "incidencia", derivacao: null, cfg }
 *  - "incidencia.acumulada" → { nucleo: "incidencia", derivacao: "acumulada", cfg }
 *
 * O cfg devolvido é o núcleo com os campos/rótulos/interpretação
 * sobrescritos pela derivação (quando existe).
 */
function resolverFaixa(chave) {
    const [nucleoKey, derivacaoKey] = chave.split(".");
    const nucleo = FORMULAS[nucleoKey];
    if (!nucleo) return null;

    if (!derivacaoKey) {
        return { chave, nucleo: nucleoKey, derivacao: null, cfg: { ...nucleo, chave } };
    }

    const deriv = (nucleo.derivacoes || []).find(d => d.chave === derivacaoKey);
    if (!deriv) {
        return { chave, nucleo: nucleoKey, derivacao: null, cfg: { ...nucleo, chave } };
    }

    const cfg = {
        ...nucleo,
        chave,
        nome: deriv.nome || nucleo.nome,
        descricao: deriv.descricao || nucleo.descricao,
        multiplicador: deriv.multiplicador ?? null,
        usaMultiplicador: deriv.multiplicador != null
            ? false
            : (deriv.usaMultiplicador ?? nucleo.usaMultiplicador),
        unidadeTexto: deriv.unidadeTexto ?? nucleo.unidadeTexto,
        artigoRotulo: deriv.artigoRotulo ?? nucleo.artigoRotulo,
        interpretar: deriv.interpretar ?? nucleo.interpretar,
        campos: aplicarRotulos(nucleo.campos, deriv.rotulos || {})
    };
    if (deriv.multiplicador != null) {
        const formulaNucleo = nucleo.formula;
        cfg.formula = (v) => formulaNucleo({ ...v, multiplicador: deriv.multiplicador });
    }
    return { chave, nucleo: nucleoKey, derivacao: derivacaoKey, cfg };
}

function aplicarRotulos(campos, rotulos) {
    return campos.map(c => ({
        ...c,
        label: rotulos[c.id] ?? c.label
    }));
}

function textoPessoas(valorPercentual, simbolo, cfg, valores) {
    if (simbolo !== "%") return "";
    const campoTotal = cfg.campos.find(c => c.total);
    if (!campoTotal) return "";
    const total = valores[campoTotal.id];
    if (!isFinite(total) || total <= 0) return "";
    const pessoas = Math.round((valorPercentual * total) / 100);
    return `${pessoas.toLocaleString("pt-PT")} ${pessoas === 1 ? "pessoa" : "pessoas"}`;
}

function sufixoInterpretacao(valorPercentual, simbolo, cfg, valores) {
    if (simbolo !== "%") return "";
    const campoTotal = cfg.campos.find(c => c.total);
    if (!campoTotal) return "";
    const total = valores[campoTotal.id];
    if (!isFinite(total) || total <= 0) return "";
    const pessoas = Math.round((valorPercentual * total) / 100);
    const pessoasTexto = `${pessoas.toLocaleString("pt-PT")} ${pessoas === 1 ? "pessoa" : "pessoas"}`;
    const totalTexto = total.toLocaleString("pt-PT");
    const rotulo = cfg.artigoRotulo || "da população";
    return `${valorPercentual}% ${rotulo} (${pessoasTexto} em ${totalTexto})`;
}


// --------------------------------------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    montarPesquisaFaixa();
    renderizarListaFaixas("");
    renderizarOpcoesMultiplicador();
    configurarTema();
});

function configurarTema() {
    const btn = document.getElementById("themeBtn");
    if (!btn) return;
    const icon = document.getElementById("themeIcon");
    const atualizarIcone = () => {
        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        if (icon) icon.className = dark ? "ri-sun-line" : "ri-moon-line";
    };
    atualizarIcone();
    btn.addEventListener("click", () => {
        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        if (dark) {
            document.documentElement.removeAttribute("data-theme");
            document.body.removeAttribute("data-theme");
            localStorage.setItem("tema", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            document.body.setAttribute("data-theme", "dark");
            localStorage.setItem("tema", "dark");
        }
        atualizarIcone();
    });
}


// --------------------------------------------------------------------------
// SELECT DE FAIXA — pesquisa + lista
// --------------------------------------------------------------------------
function montarPesquisaFaixa() {
    const container = document.getElementById("faixaOptions");
    container.innerHTML = "";

    const pesquisaWrap = document.createElement("div");
    pesquisaWrap.className = "select-pesquisa-wrapper";
    pesquisaWrap.innerHTML = `
        <i class="ri-search-line"></i>
        <input type="text" class="select-pesquisa" id="pesquisaFaixa"
               placeholder="Pesquisar taxa…" autocomplete="off">
    `;
    container.appendChild(pesquisaWrap);

    const lista = document.createElement("div");
    lista.id = "listaFaixas";
    container.appendChild(lista);

    const input = document.getElementById("pesquisaFaixa");
    input.addEventListener("input", (e) => {
        pesquisaAtual = e.target.value;
        renderizarListaFaixas(pesquisaAtual);
    });
}

/**
 * Reconstrói a lista de faixas.
 * - Sem duplicados: cada núcleo aparece uma vez, cada derivação uma vez.
 * - Com pesquisa: filtra por nome/descrição/categoria.
 * - Reaplica a seleção atual (se existir) ao fim.
 */
function renderizarListaFaixas(termo) {
    const lista = document.getElementById("listaFaixas");
    if (!lista) return;
    lista.innerHTML = "";

    const t = (termo || "").trim().toLowerCase();

    // Agrupar por categoria (mantendo a ordem de aparição)
    const porCategoria = {};
    Object.entries(FORMULAS).forEach(([key, cfg]) => {
        const cat = cfg.categoria || "Outras";
        if (!porCategoria[cat]) porCategoria[cat] = [];
        porCategoria[cat].push([key, cfg]);
    });

    let totalVisiveis = 0;

    Object.entries(porCategoria).forEach(([cat, itens]) => {
        // 1) Filtrar itens que correspondem ao termo
        const visiveis = [];
        itens.forEach(([key, cfg]) => {
            const matchNucleo =
                cfg.nome.toLowerCase().includes(t) ||
                (cfg.descricao || "").toLowerCase().includes(t) ||
                cat.toLowerCase().includes(t);

            const derivacoesMatch = (cfg.derivacoes || []).filter(d =>
                d.nome.toLowerCase().includes(t) ||
                (d.descricao || "").toLowerCase().includes(t)
            );

            if (!t || matchNucleo) {
                // mostra o núcleo + todas as derivações
                visiveis.push({ key, cfg, derivacao: null });
                (cfg.derivacoes || []).forEach(d => {
                    visiveis.push({ key, cfg, derivacao: d });
                });
            } else if (derivacoesMatch.length > 0) {
                // mostra só as derivações que matcham
                derivacoesMatch.forEach(d => {
                    visiveis.push({ key, cfg, derivacao: d });
                });
            }
        });

        if (visiveis.length === 0) return;

        // 2) Cabeçalho da categoria
        const header = document.createElement("div");
        header.className = "categoria-header";
        header.innerHTML = `<i class="ri-folder-line"></i>${cat}`;
        lista.appendChild(header);

        // 3) Opções — sem duplicados
        const vistos = new Set();
        visiveis.forEach(({ key, cfg, derivacao }) => {
            const chave = derivacao ? `${key}.${derivacao.chave}` : key;
            if (vistos.has(chave)) return;  // garante unicidade
            vistos.add(chave);

            const div = document.createElement("div");
            div.className = "custom-select-option" + (derivacao ? " derivacao" : "");
            div.dataset.value = chave;
            div.onclick = () => selecionarFaixa(chave);

            if (derivacao) {
                div.innerHTML = `
                    <div class="option-content">
                        <span class="option-titulo">${derivacao.nome}</span>
                        <span class="option-desc">${derivacao.descricao || ""}</span>
                    </div>
                `;
            } else {
                div.innerHTML = `
                    <i class="${cfg.icone}"></i>
                    <div class="option-content">
                        <span class="option-titulo">${cfg.nome}</span>
                        <span class="option-desc">${cfg.descricao || ""}</span>
                    </div>
                `;
            }

            lista.appendChild(div);
            totalVisiveis++;
        });
    });

    if (totalVisiveis === 0) {
        const vazio = document.createElement("div");
        vazio.className = "sem-resultados";
        vazio.textContent = "Nenhuma taxa encontrada.";
        lista.appendChild(vazio);
    }

    // 4) Reaplicar seleção atual (só uma opção fica marcada)
    aplicarSelecaoNaLista();
}

/**
 * Marca na lista apenas a opção correspondente à faixa atual.
 * Limpa "selecionado" de todas antes.
 */
function aplicarSelecaoNaLista() {
    const lista = document.getElementById("listaFaixas");
    if (!lista) return;

    lista.querySelectorAll(".custom-select-option").forEach(el => {
        el.classList.remove("selecionado");
    });

    if (!faixaAtual) return;

    const chave = faixaAtual.chave;
    const alvo = lista.querySelector(`.custom-select-option[data-value="${cssEscape(chave)}"]`);
    if (alvo) alvo.classList.add("selecionado");
}

function cssEscape(s) {
    // suficiente para chaves tipo "incidencia.acumulada"
    return String(s).replace(/[^a-zA-Z0-9_.-]/g, "\\$&");
}

function selecionarFaixa(chave) {
    const resolvido = resolverFaixa(chave);
    if (!resolvido) return;

    faixaAtual = resolvido;
    const { cfg, nucleo, derivacao } = resolvido;

    document.getElementById("faixaSelecionada").textContent =
        derivacao ? `${FORMULAS[nucleo].nome} · ${cfg.nome}` : cfg.nome;

    fecharTodosSelects();

    document.getElementById("estadoVazio").style.display = "none";
    document.getElementById("camposTaxa").style.display = "block";
    document.getElementById("caxaBotoes").style.display = "flex";

    const multiSelect = document.getElementById("multiplicadorSelect");
    if (cfg.multiplicador != null) {
        multiSelect.style.display = "none";
        multiplicadorAtual = cfg.multiplicador;
    } else if (cfg.usaMultiplicador === false) {
        multiSelect.style.display = "none";
        multiplicadorAtual = 100;
    } else {
        multiSelect.style.display = "block";
        if (!MULTIPLICADORES.find(m => m.valor === multiplicadorAtual)) {
            multiplicadorAtual = 1000;
        }
    }

    renderizarCampos(cfg);
    limparResultado();
}


// --------------------------------------------------------------------------
// SELECT DE MULTIPLICADOR
// --------------------------------------------------------------------------
function renderizarOpcoesMultiplicador() {
    const container = document.getElementById("multiplicadorOptions");
    container.innerHTML = "";

    MULTIPLICADORES.forEach(m => {
        const div = document.createElement("div");
        div.className = "custom-select-option" + (m.valor === multiplicadorAtual ? " selecionado" : "");
        div.dataset.value = m.valor;
        div.onclick = () => selecionarMultiplicador(m.valor);
        div.innerHTML = `
            <i class="ri-hashtag"></i>
            <div class="option-content">
                <span class="option-titulo">
                    ${m.label}${m.recomendado ? " <small>[recomendado]</small>" : ""}
                </span>
            </div>
        `;
        container.appendChild(div);
    });

    const inicial = MULTIPLICADORES.find(x => x.valor === multiplicadorAtual);
    if (inicial) {
        document.getElementById("multiplicadorSelecionado").textContent = inicial.label;
    }
}

function selecionarMultiplicador(valor) {
    multiplicadorAtual = valor;
    const m = MULTIPLICADORES.find(x => x.valor === valor);
    document.getElementById("multiplicadorSelecionado").textContent = m.label;
    document.querySelectorAll("#multiplicadorOptions .custom-select-option").forEach(el => {
        el.classList.toggle("selecionado", Number(el.dataset.value) === valor);
    });
    fecharTodosSelects();
}


// --------------------------------------------------------------------------
// SELECTS — toggle / fecho
// --------------------------------------------------------------------------
function toggleCustomSelect(id) {
    const wrap = document.getElementById(id);
    const options = wrap.querySelector(".custom-select-options");
    const trigger = wrap.querySelector(".custom-select-trigger");
    const aberto = options.classList.contains("aberto");

    document.querySelectorAll(".custom-select-options.aberto").forEach(el => {
        el.classList.remove("aberto");
        el.previousElementSibling?.classList.remove("aberto");
    });

    if (!aberto) {
        options.classList.add("aberto");
        trigger.classList.add("aberto");

        // Ao abrir o select de faixa, reaplicar seleção (garante só 1 marcada)
        if (id === "faixaSelect") {
            aplicarSelecaoNaLista();
            const pesquisa = options.querySelector(".select-pesquisa");
            if (pesquisa) setTimeout(() => pesquisa.focus(), 50);
        }
    }
}

function fecharTodosSelects() {
    document.querySelectorAll(".custom-select-options.aberto").forEach(el => {
        el.classList.remove("aberto");
        el.previousElementSibling?.classList.remove("aberto");
    });
}


// --------------------------------------------------------------------------
// CAMPOS DINÂMICOS
// --------------------------------------------------------------------------
function renderizarCampos(cfg) {
    const grid = document.getElementById("camposGrid");
    grid.innerHTML = "";

    cfg.campos.forEach(campo => {
        const div = document.createElement("div");
        div.className = "entradas_de_dados floating-group";
        div.id = `campo_${campo.id}`;
        div.innerHTML = `
            <i class="${campo.icone}"></i>
            <input type="text" id="${campo.id}" placeholder=" " inputmode="decimal" autocomplete="off">
            <label class="label-flutuante" for="${campo.id}">${campo.label}</label>
            ${campo.unidade ? `<span class="unidade-fixa">${campo.unidade}</span>` : ""}
        `;
        grid.appendChild(div);
    });
}


// --------------------------------------------------------------------------
// CÁLCULO
// --------------------------------------------------------------------------
function calcular() {
    if (!faixaAtual) return;
    const { cfg } = faixaAtual;

    const multi = cfg.multiplicador != null
        ? cfg.multiplicador
        : (cfg.usaMultiplicador === false ? 100 : multiplicadorAtual);

    const valores = { multiplicador: multi };

    for (const campo of cfg.campos) {
        const input = document.getElementById(campo.id);
        const val = lerNumero(input);

        if (isNaN(val) || val < 0) {
            mostrarModal(`Preencha o campo "${campo.label}" com um valor válido.`);
            input.focus();
            return;
        }
        if (campo.total && val === 0) {
            mostrarModal(`O campo "${campo.label}" não pode ser zero.`);
            input.focus();
            return;
        }
        valores[campo.id] = val;
    }

    const bruto = cfg.formula(valores);
    if (!isFinite(bruto) || isNaN(bruto)) {
        mostrarModal("Não foi possível calcular com os valores fornecidos.");
        return;
    }

    resultadoAtual = { bruto, cfg, valores };
    renderizarResultado(bruto, cfg, valores);
    vibrarResultado();
}

/**
 * Aplica a classe `.vibrar` ao card de resultado (ou à calculator-box
 * se o card ainda não existir). Remove-a ao fim da animação para
 * permitir vibrações sucessivas.
 */
function vibrarResultado() {
    const alvo = document.querySelector("#resultado .taxa-card")
        || document.querySelector(".calculator-box");
    if (!alvo) return;

    alvo.classList.remove("vibrar");
    // forçar reflow para a animação reiniciar se já estava a vibrar
    void alvo.offsetWidth;
    alvo.classList.add("vibrar");

    alvo.addEventListener("animationend", () => {
        alvo.classList.remove("vibrar");
    }, { once: true });
}


// --------------------------------------------------------------------------
// RESULTADO
// --------------------------------------------------------------------------
function renderizarResultado(bruto, cfg, valores) {
    const container = document.getElementById("resultado");

    const inteiro = Number.isInteger(bruto);
    const m = valores.multiplicador;
    const simbolo = resolverUnidade(cfg, m);

    const valorPrincipal = inteiro ? String(bruto) : formatarDecimal(bruto);
    const arredondado = Math.round(bruto);
    const mostraArredondado = !inteiro && simbolo !== "%";

    const textoPessoasPrincipal = textoPessoas(bruto, simbolo, cfg, valores);
    const textoPessoasArredondado = textoPessoas(arredondado, simbolo, cfg, valores);

    const valorParaInterpretar = inteiro ? bruto : Number(bruto.toFixed(2));
    const interpretacaoBase = cfg.interpretar(valorParaInterpretar, m);
    const sufixo = sufixoInterpretacao(valorParaInterpretar, simbolo, cfg, valores);
    const interpretacao = sufixo
        ? `${interpretacaoBase} <br><small style="opacity:.65;">${sufixo}</small>`
        : interpretacaoBase;

    const expressao = typeof cfg.expressao === "function" ? cfg.expressao(m) : cfg.expressao;

    container.innerHTML = `
        <div class="taxa-card">
            <div class="taxa-card-header">
                <div class="taxa-icon"><i class="${cfg.icone}"></i></div>
                <div class="taxa-titulo">
                    <strong>${cfg.nome}</strong>
                    <small>Resultado</small>
                </div>
            </div>
    
            <div class="caixa">
        
                    <div class="taxa-valor-principal">
                        <span class="valor">${valorPrincipal}</span>
                        <span class="valor-unidade">${simbolo}</span>
                        ${textoPessoasPrincipal ? `<div class="taxa-pessoas">≈ ${textoPessoasPrincipal}</div>` : ""}
                    </div>
        
                    ${mostraArredondado ? `
                    <div class="taxa-valor-secundario">
                        <span class="label">Arredondando</span>
                        <span class="valor">${arredondado} ${simbolo}</span>
                        ${textoPessoasArredondado ? `<div class="taxa-pessoas-secundario">≈ ${textoPessoasArredondado}</div>` : ""}
                    </div>
                    ` : ""}
            
             </div>

            <div class="taxa-interpretacao">
                <i class="ri-lightbulb-line"></i>
                <span>${interpretacao}</span>
            </div>

            <button class="taxa-formula-toggle" id="btnFormula" onclick="toggleFormula()">
                <i class="ri-arrow-down-s-line"></i>
                <span>Mostrar fórmula</span>
            </button>

            <div class="taxa-formula-box" id="formulaBox">
                <div class="formula-expressao">${expressao}</div>
                <div class="formula-descricao">${cfg.descricaoFormula}</div>
            </div>
        </div>
    `;
}

function toggleFormula() {
    const box = document.getElementById("formulaBox");
    const btn = document.getElementById("btnFormula");
    if (!box || !btn) return;
    const aberto = box.classList.toggle("aberto");
    btn.classList.toggle("aberto", aberto);
    btn.querySelector("span").textContent = aberto ? "Ocultar fórmula" : "Mostrar fórmula";
}


// --------------------------------------------------------------------------
// LIMPAR
// --------------------------------------------------------------------------
function limpar() {
    if (!faixaAtual) return;
    const { cfg } = faixaAtual;
    cfg.campos.forEach(c => {
        const input = document.getElementById(c.id);
        if (input) input.value = "";
    });
    limparResultado();
}

function limparResultado() {
    const container = document.getElementById("resultado");
    container.innerHTML = "";
    resultadoAtual = null;
}


// --------------------------------------------------------------------------
// MODAL
// --------------------------------------------------------------------------
function mostrarModal(msg) {
    document.getElementById("modalMensagem").textContent = msg;
    document.getElementById("meuModal").style.display = "flex";
    document.body.classList.add("modal-aberto");
}

function fecharModal() {
    document.getElementById("meuModal").style.display = "none";
    document.body.classList.remove("modal-aberto");
}


// --------------------------------------------------------------------------
// FECHO DE SELECTS AO CLICAR FORA
// --------------------------------------------------------------------------
document.addEventListener("click", (e) => {
    if (!e.target.closest(".custom-select")) fecharTodosSelects();
});