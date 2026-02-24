/*
Crie testes unitários para validar o comportamento da fábrica RefundRuleFactory.
Valide os diferentes cenários de decisão baseados no número de dias até o check-in.
*/

it("deve retornar FullRefund quando a reserva for cancelada com mais de 7 dias de antecedência")
it("deve retornar PartialRefund quando a reserva for cancelada entre 1 e 7 dias de antecedência")
it("deve retornar NoRefund quando a reserva for cancelada com menos de 1 dia de antecedência")