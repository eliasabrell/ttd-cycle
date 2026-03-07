import { Property } from "../../domain/entities/property";
import { PropertyRepository } from "../../domain/repositories/property_repository";

export class PropertyService {
  constructor(private readonly propertyRepository: PropertyRepository) {}

  async findPropertyById(id: string): Promise<Property | null> {
    return this.propertyRepository.findById(id);
  }

  async createProperty(
    name: string, 
    description: string, 
    maxGuests: number, 
    basePricePerNight: number
  ): Promise<Property> {
    const property = new Property(
      Date.now().toString(),
      name,
      description,
      maxGuests,
      basePricePerNight
    );

    await this.propertyRepository.save(property);
    return property;
  }
}