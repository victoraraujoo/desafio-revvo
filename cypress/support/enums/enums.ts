export enum UrlPaginasEnum {
  LOGIN = "/login/index.php?lang=pt_br",
  CADASTRO_CURSO = "/course/edit.php?category=0&lang=pt_br",
}

export enum UrlValidadaEnum {
  LOGIN = "/login/index.php?",
  REDIRECIONAR_CURSO = "/course/view.php?id=",
}

export enum MensagemsValidacaoEnum {
  SAUDACAO_LOGIN = "Hi, Admin!",
  LOGIN_INCORRETO = "Nome de usuário ou senha errados. Por favor tente outra vez.",
  ERRO_NOME_COMPLETO = "Está faltando o nome completo",
  ERRO_NOME_BREVE = "Está faltando o nome breve",
}

export enum OpcoesCursoEnum {
  CURSO = "coursehome",
  CONFIGURACOES = "editsettings",
}
