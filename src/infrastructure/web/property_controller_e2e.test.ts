/*
Crie testes end-to-end para o endpoint POST /properties.
Implemente o método createProperty em src/application/services/property_service.ts
Implemente a validação do atributo basePricePerNight que obrigatoriamente deve ter um valor maior que 0 src/domain/entities/property.ts
Valide que o endpoint cria a propriedade corretamente e retorna as mensagens de erro apropriadas com o código HTTP correto.
*/

it("deve criar uma propriedade com sucesso")
it("deve retornar erro com código 400 e mensagem 'O nome da propriedade é obrigatório.' ao enviar um nome vazio")
it("deve retornar erro com código 400 e mensagem 'A capacidade máxima deve ser maior que zero.' ao enviar maxGuests igual a zero ou negativo")
it("deve retornar erro com código 400 e mensagem 'O preço base por noite é obrigatório.' ao enviar basePricePerNight ausente")
