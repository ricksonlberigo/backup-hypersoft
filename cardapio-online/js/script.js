$(document).ready(function () {
  cardapio.eventos.init()
})

var cardapio = {}

var MEU_CARRINHO = []

cardapio.eventos = {
  init: () => {
    cardapio.metodos.obterItensCardapio()
  },
}

cardapio.metodos = {
  // Obtém a lista de itens do cardápio
  obterItensCardapio: (categoria = 'burgers', verMais = false) => {
    var filtro = MENU[categoria]

    if (!verMais) {
      $('#itensCardapio').html('')
      $('#btnVerMais').removeClass('hidden')
    }

    $.each(filtro, (i, e) => {
      let temp = cardapio.templates.item
        .replace(/\${id}/g, e.id)
        .replace(/\${img}/g, e.img)
        .replace(/\${name}/g, e.name)
        .replace(/\${price}/g, e.price.toFixed(2).replace('.', ','))

      // Botão ver mais foi clicado (12 itens)
      if (verMais && i >= 8 && i < 12) {
        $('#itensCardapio').append(temp)
      }

      // Paginação inicial (8 itens)
      if (!verMais && i < 8) {
        $('#itensCardapio').append(temp)
      }
    })

    // remove o ativo
    $('.container-menu a').removeClass('active')

    // seta o menu para ativo
    $('#menu-' + categoria).addClass('active')
  },

  // Clique no botão de ver mais
  verMais: () => {
    var ativo = $('.container-menu a.active').attr('id').split('menu-')[1]
    cardapio.metodos.obterItensCardapio(ativo, true)

    $('#btnVerMais').addClass('hidden')
  },

  // Diminuir quantidade de itens do cardapio
  diminuirQuantidade: id => {
    let qntdAtual = parseInt($('#qntd-' + id).text())

    if (qntdAtual > 0) {
      $('#qntd-' + id).text(qntdAtual - 1)
    }
  },

  // Aumentar quantidade de itens do cardapio
  aumentarQuantidade: id => {
    let qntdAtual = parseInt($('#qntd-' + id).text())
    $('#qntd-' + id).text(qntdAtual + 1)
  },

  // Adicionar o item ao carrinho
  adicionarAoCarrinho: id => {
    let qntdAtual = parseInt($('#qntd-' + id).text())

    if (qntdAtual > 0) {
      // Obter a categoria ativa
      var categoria = $('.container-menu a.active').attr('id').split('menu-')[1]

      // Obtém a lista de itens
      let filtro = MENU[categoria]

      // Obtém o item
      let item = $.grep(filtro, (e, i) => {
        return e.id == id
      })

      if (item.length > 0) {
        // Validar se já existe esse item no carrinho
        let existe = $.grep(MEU_CARRINHO, (elem, index) => {
          return elem.id == id
        })
        // Caso já exista só altera a quantidade
        if (existe.length > 0) {
          let objIndex = MEU_CARRINHO.findIndex(obj => obj.id == id)
          MEU_CARRINHO[objIndex].qntd = MEU_CARRINHO[objIndex].qntd + qntdAtual
        }
        // Caso ainda não exista o item noc arrinho, adiciona ele
        else {
          item[0].qntd = qntdAtual
          MEU_CARRINHO.push(item[0])
        }

        cardapio.metodos.mensagem('Item adicionado ao carrinho', 'green')
        $('#qntd-' + id).text(0)

        cardapio.metodos.atualizarBadgeTotal()
      }
    }
  },

  // Atualiza o badge de totais dos botões "Meu carrinho"
  atualizarBadgeTotal: () => {
    var total = 0
    $.each(MEU_CARRINHO, (i, e) => {
      total += e.qntd
    })

    if (total > 0) {
      $('.botao-carrinho').removeClass('hidden')
      $('.container-total-carrinho').removeClass('hidden')
    } else {
      $('.botao-carrinho').addClass('hidden')
      $('.container-total-carrinho').addClass('hidden')
    }

    $('.badge-total-carrinho').html(total)
  },

  // Abrir modal de carrinho
  abrirCarrinho: function (abrir) {
    if (abrir) {
      $('#modalCarrinho').removeClass('hidden')
      cardapio.metodos.carregarEtapa(1)
    } else {
      $('#modalCarrinho').addClass('hidden')
    }
  },

  // Aletra os textos e exibe os botões das etapas
  carregarEtapa: etapa => {
    if (etapa == 1) {
      $('#lblTituloEtapa').text('Seu carrinho:')
      $('#itensCarrinho').removeClass('hidden')
      $('#localEntrega').addClass('hidden')
      $('#resumoCarrinho').addClass('hidden')

      $('.etapa').removeClass('active')
      $('.etapa1').addClass('active')

      $('#btnEtapaPedido').removeClass('hidden')
      $('#btnEtapaEndereco').addClass('hidden')
      $('#btnEtapaResumo').addClass('hidden')
      $('#btnVoltar').addClass('hidden')
    }
    if (etapa == 2) {
      $('#lblTituloEtapa').text('Endereço de entrega:')
      $('#itensCarrinho').addClass('hidden')
      $('#localEntrega').removeClass('hidden')
      $('#resumoCarrinho').addClass('hidden')

      $('.etapa').removeClass('active')
      $('.etapa1').addClass('active')
      $('.etapa2').addClass('active')

      $('#btnEtapaPedido').removeClass('hidden')
      $('#btnEtapaEndereco').addClass('hidden')
      $('#btnEtapaResumo').addClass('hidden')
      $('#btnVoltar').addClass('hidden')
    }
    if (etapa == 3) {
    }
  },

  // Exibir mensagens de alert
  mensagem: (texto, cor = 'red', tempo = 3500) => {
    let id = Math.floor(Date.now() * Math.random()).toString()

    let msg = `<div id="msg-${id}" class="animated fadeInDown toast ${cor}">${texto}</div>`
    $('#container-mensagens').append(msg)

    setTimeout(() => {
      $('#msg-' + id).removeClass('fadeInDown')
      $('#msg-' + id).addClass('fadeOutUp')
      setTimeout(() => {
        $("#msg-' + id").remove()
      }, 800)
    }, tempo)
  },
}

cardapio.templates = {
  item: `
  <div class="col-3 mb-5">
  <div class="card card-item" id="\${id}">
    <div class="img-produto">
      <img
        src="\${img}"
        alt=""
      />
    </div>
    <p class="title-produto text-center mt-4">
      <b>\${name}</b>
    </p>
    <p class="price-produto text-center">
      <b>R$ \${price}</b>
    </p>
    <div class="add-carrinho">
      <span class="btn-menos" onclick="cardapio.metodos.diminuirQuantidade('\${id}')"><i class="fas fa-minus"></i></span>
      <span class="add-numero-itens" id="qntd-\${id}">0</span>
      <span class="btn-mais" onclick="cardapio.metodos.aumentarQuantidade('\${id}')"><i class="fas fa-plus"></i></span>
      <span class="btn btn-add" onclick="cardapio.metodos.adicionarAoCarrinho('\${id}')"
        ><i class="fas fa-shopping-bag"></i
      ></span>
    </div>
  </div>
</div>
  `,
}
