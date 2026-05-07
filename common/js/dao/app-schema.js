export default {
  schemaVersion: 9,
  objectTypes: [
    {
      objectTypeName: "SGULabor_setting",
      fields: [
        {
          fieldName: "key",
          fieldType: "String",
          belongPrimaryKey: true,
          notNull: true,
          isNeedEncrypt: false,
          isSensitive: false,
        },
        {
          fieldName: "value",
          fieldType: "Text",
          belongPrimaryKey: false,
          notNull: false,
          isNeedEncrypt: false,
          isSensitive: false,
        },
      ],
      indexes: [
        {
          indexName: "primary_key_index",
          indexList: [
            {
              fieldName: "key",
              sortType: "ASC",
            },
          ],
        },
      ],
    },
  ],
  permissions: [
    {
      objectTypeName: "SGULabor_setting",
      permissions: [
        {
          role: "World",
          rights: ["Read"],
        },
        {
          role: "Authenticated",
          rights: ["Read"],
        },
        {
          role: "Creator",
          rights: ["Read", "Upsert", "Delete"],
        },
        {
          role: "Administrator",
          rights: ["Read", "Upsert", "Delete"],
        },
      ],
    },
  ],
};
