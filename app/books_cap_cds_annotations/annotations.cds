using LogaliGroup as service from '../../srv/books';

annotate service.BookSets with @odata.draft.enabled;

annotate service.BookSets with {
    bookCode        @title: 'Book Code';
    title           @title: 'Title';
    description     @title: 'Description';
    author          @title: 'Author';
    publicationYear @title: 'Publication Year';
    category        @title: 'Category';
    language        @title: 'Language';
    rating          @title: 'Rating';
    stock           @title: 'Stock';
    price           @title: 'Price';
};

annotate service.VH_Categories with {
    ID  @title: 'Categories'  @Common: {
        Text           : category,
        TextArrangement: #TextOnly
    }
};

annotate service.BookSets with {
    stock    @Common: {
        Text           : stock.name,
        TextArrangement: #TextOnly
    };
    category @Common: {
        Text           : category.category,
        TextArrangement: #TextOnly,
        ValueList      : {
            $Type         : 'Common.ValueListType',
            CollectionPath: 'VH_Categories',
            Parameters    : [{
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: category_ID,
                ValueListProperty: 'ID'
            }]
        }
    };
    author   @Common: {ValueList: {
        $Type         : 'Common.ValueListType',
        CollectionPath: 'BookSets',
        Parameters    : [{
            $Type            : 'Common.ValueListParameterInOut',
            LocalDataProperty: author,
            ValueListProperty: 'author'
        }]
    }, }
}

annotate service.BookSets with @(
    Capabilities.FilterRestrictions: {
        $Type                       : 'Capabilities.FilterRestrictionsType',
        FilterExpressionRestrictions: [{
            $Type             : 'Capabilities.FilterExpressionRestrictionType',
            Property          : bookCode,
            AllowedExpressions: 'SearchExpression'
        }]
    },
    UI.SelectionFields             : [
        bookCode,
        author,
        category_ID,
        language_code,
        stock_code
    ],
    UI.HeaderInfo                  : {
        $Type         : 'UI.HeaderInfoType',
        TypeName      : 'Book',
        TypeNamePlural: 'Books',
        Title         : {
            $Type: 'UI.DataField',
            Value: title
        },
        Description   : {
            $Type: 'UI.DataField',
            Value: bookCode
        },
    },

    UI.LineItem                    : [
        {
            $Type: 'UI.DataField',
            Value: bookCode
        },
        {
            $Type: 'UI.DataField',
            Value: title
        },
        {
            $Type: 'UI.DataField',
            Value: description,
            ![@UI.Hidden]
        },
        {
            $Type: 'UI.DataField',
            Value: author,
            ![@UI.Hidden]
        },
        {
            $Type: 'UI.DataField',
            Value: category_ID
        },
        {
            $Type: 'UI.DataField',
            Value: language_code,
        },
        {
            $Type                : 'UI.DataFieldForAnnotation',
            Target               : '@UI.DataPoint',
            ![@HTML5.CssDefaults]: {
                $Type: 'HTML5.CssDefaultsType',
                width: '10rem',
            },

        },
        {
            $Type                : 'UI.DataField',
            Value                : stock_code,
            Criticality          : stock.criticality,
            ![@HTML5.CssDefaults]: {
                $Type: 'HTML5.CssDefaultsType',
                width: '10rem'
            },
        },
        {
            $Type: 'UI.DataField',
            Value: price
        }
    ],
    UI.DataPoint                   : {
        $Type        : 'UI.DataPointType',
        Value        : rating,
        Visualization: #Rating
    },
    UI.FieldGroup                  : {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Value: bookCode
            },
            {
                $Type: 'UI.DataField',
                Value: title
            },
            {
                $Type: 'UI.DataField',
                Value: description
            },
            {
                $Type: 'UI.DataField',
                Value: author
            },
            {
                $Type: 'UI.DataField',
                Value: publicationYear
            },
            {
                $Type: 'UI.DataField',
                Value: category_ID
            },
            {
                $Type: 'UI.DataField',
                Value: language_code
            },
            {
                $Type: 'UI.DataField',
                Value: rating
            },
            {
                $Type: 'UI.DataField',
                Value: stock_code
            },
            {
                $Type: 'UI.DataField',
                Value: price
            }
        ]
    },
    UI.Facets                      : [{
        $Type : 'UI.ReferenceFacet',
        Target: '@UI.FieldGroup',
        Label : 'Book Information'
    }]
);
