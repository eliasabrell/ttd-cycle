/*
Crie testes para validar as funções toDomain e toPersistence dos mappers de Property e Booking.
Valide se os mappers convertem os objetos corretamente.
Adicione cenários onde os campos obrigatórios estão ausentes e valide se a exceção correta é lançada.
*/

it("deve converter PropertyEntity em Property corretamente")
it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity")
it("deve converter Property para PropertyEntity corretamente")

import { PropertyMapper } from "./property_mapper";
import { PropertyEntity } from "../entities/property_entity";
import { Property } from "../../../domain/entities/property";

describe("PropertyMapper", () => {
  // Teste 1: O caminho feliz (Sucesso)
  it("deve converter PropertyEntity em Property corretamente", () => {
    const entity = new PropertyEntity();
    entity.id = "123";
    entity.name = "Casa de Praia";
    entity.description = "Vista para o mar";
    entity.maxGuests = 5;
    entity.basePricePerNight = 150;

    const domain = PropertyMapper.toDomain(entity);

    // O expect é onde a mágica acontece. Se o valor for diferente, o teste grita.
    expect(domain.getId()).toBe(entity.id);
    expect(domain.getName()).toBe(entity.name);
    expect(domain.getMaxGuests()).toBe(entity.maxGuests);
    expect(domain instanceof Property).toBe(true); // Garante que virou o objeto certo
  });
});