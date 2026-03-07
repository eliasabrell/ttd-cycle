import { PropertyMapper } from "./property_mapper";
import { PropertyEntity } from "../entities/property_entity";
import { Property } from "../../../domain/entities/property";

describe("PropertyMapper", () => {
  it("deve converter PropertyEntity em Property corretamente", () => {
    const entity = new PropertyEntity();
    entity.id = "123";
    entity.name = "Casa de Praia";
    entity.description = "Vista para o mar";
    entity.maxGuests = 5;
    entity.basePricePerNight = 150;

    const domain = PropertyMapper.toDomain(entity);

    expect(domain.getId()).toBe(entity.id);
    expect(domain.getName()).toBe(entity.name);
    expect(domain.getMaxGuests()).toBe(entity.maxGuests);
    expect(domain instanceof Property).toBe(true);
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity", () => {
  const entity = new PropertyEntity();
  entity.id = "123";

  expect(() => PropertyMapper.toDomain(entity)).toThrow("O nome da propriedade é obrigatório."); 
});

  it("deve converter Property para PropertyEntity corretamente", () => {
    const domain = new Property("1", "Sítio", "Verde", 10, 100);

    const entity = PropertyMapper.toPersistence(domain);

    expect(entity.id).toBe("1");
    expect(entity.name).toBe("Sítio");
    expect(entity.basePricePerNight).toBe(100);
  });
});