var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_DEM_SCP_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DEM_SCP<br />\
    <img src="styles/legend/DEM_SCP_1_0.png" /> <= 860.6000<br />\
    <img src="styles/legend/DEM_SCP_1_1.png" /> 860.6000 - 2185.2000<br />\
    <img src="styles/legend/DEM_SCP_1_2.png" /> 2185.2000 - 3509.8000<br />\
    <img src="styles/legend/DEM_SCP_1_3.png" /> 3509.8000 - 4834.4000<br />\
    <img src="styles/legend/DEM_SCP_1_4.png" /> > 4834.4000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DEM_SCP_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8558956.126442, -747101.783096, -8449050.148953, -663461.442797]
        })
    });
var lyr_Sombreado_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Sombreado<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Sombreado_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8558956.126442, -747101.783096, -8449050.148953, -663461.442797]
        })
    });
var lyr_Aspecto_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Aspecto<br />\
    <img src="styles/legend/Aspecto_3_0.png" /> Norte<br />\
    <img src="styles/legend/Aspecto_3_1.png" /> Este<br />\
    <img src="styles/legend/Aspecto_3_2.png" /> Sur<br />\
    <img src="styles/legend/Aspecto_3_3.png" /> Oeste<br />\
    <img src="styles/legend/Aspecto_3_4.png" /> Norte<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Aspecto_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8558956.126442, -747101.783096, -8449050.148953, -663461.442797]
        })
    });
var lyr_Pendiente_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Pendiente<br />\
    <img src="styles/legend/Pendiente_4_0.png" /> <= 10.0000<br />\
    <img src="styles/legend/Pendiente_4_1.png" /> 10.0000 - 20.0000<br />\
    <img src="styles/legend/Pendiente_4_2.png" /> 20.0000 - 35.0000<br />\
    <img src="styles/legend/Pendiente_4_3.png" /> > 35.0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Pendiente_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8558956.126442, -747101.783096, -8449050.148953, -663461.442797]
        })
    });
var format_Distritos_Lamas_5 = new ol.format.GeoJSON();
var features_Distritos_Lamas_5 = format_Distritos_Lamas_5.readFeatures(json_Distritos_Lamas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distritos_Lamas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distritos_Lamas_5.addFeatures(features_Distritos_Lamas_5);
var lyr_Distritos_Lamas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distritos_Lamas_5, 
                style: style_Distritos_Lamas_5,
                popuplayertitle: 'Distritos_Lamas',
                interactive: true,
    title: 'Distritos_Lamas<br />\
    <img src="styles/legend/Distritos_Lamas_5_0.png" /> ALONSO DE ALVARADO<br />\
    <img src="styles/legend/Distritos_Lamas_5_1.png" /> BARRANQUITA<br />\
    <img src="styles/legend/Distritos_Lamas_5_2.png" /> CAYNARACHI<br />\
    <img src="styles/legend/Distritos_Lamas_5_3.png" /> CUÑUMBUQUI<br />\
    <img src="styles/legend/Distritos_Lamas_5_4.png" /> LAMAS<br />\
    <img src="styles/legend/Distritos_Lamas_5_5.png" /> PINTO RECODO<br />\
    <img src="styles/legend/Distritos_Lamas_5_6.png" /> RUMISAPA<br />\
    <img src="styles/legend/Distritos_Lamas_5_7.png" /> SAN ROQUE DE CUMBAZA<br />\
    <img src="styles/legend/Distritos_Lamas_5_8.png" /> SHANAO<br />\
    <img src="styles/legend/Distritos_Lamas_5_9.png" /> TABALOSOS<br />\
    <img src="styles/legend/Distritos_Lamas_5_10.png" /> ZAPATERO<br />\
    <img src="styles/legend/Distritos_Lamas_5_11.png" /> <br />' });
var format_Centros_educativos_6 = new ol.format.GeoJSON();
var features_Centros_educativos_6 = format_Centros_educativos_6.readFeatures(json_Centros_educativos_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centros_educativos_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centros_educativos_6.addFeatures(features_Centros_educativos_6);
var lyr_Centros_educativos_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centros_educativos_6, 
                style: style_Centros_educativos_6,
                popuplayertitle: 'Centros_educativos',
                interactive: true,
    title: 'Centros_educativos<br />\
    <img src="styles/legend/Centros_educativos_6_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/Centros_educativos_6_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/Centros_educativos_6_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/Centros_educativos_6_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/Centros_educativos_6_4.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/Centros_educativos_6_5.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/Centros_educativos_6_6.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/Centros_educativos_6_7.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/Centros_educativos_6_8.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/Centros_educativos_6_9.png" /> Primaria<br />\
    <img src="styles/legend/Centros_educativos_6_10.png" /> Secundaria<br />\
    <img src="styles/legend/Centros_educativos_6_11.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/Centros_educativos_6_12.png" /> <br />' });
var format_Lamas_7 = new ol.format.GeoJSON();
var features_Lamas_7 = format_Lamas_7.readFeatures(json_Lamas_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lamas_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lamas_7.addFeatures(features_Lamas_7);
var lyr_Lamas_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lamas_7, 
                style: style_Lamas_7,
                popuplayertitle: 'Lamas',
                interactive: true,
                title: '<img src="styles/legend/Lamas_7.png" /> Lamas'
            });

lyr_OSMStandard_0.setVisible(true);lyr_DEM_SCP_1.setVisible(true);lyr_Sombreado_2.setVisible(true);lyr_Aspecto_3.setVisible(true);lyr_Pendiente_4.setVisible(true);lyr_Distritos_Lamas_5.setVisible(true);lyr_Centros_educativos_6.setVisible(true);lyr_Lamas_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_DEM_SCP_1,lyr_Sombreado_2,lyr_Aspecto_3,lyr_Pendiente_4,lyr_Distritos_Lamas_5,lyr_Centros_educativos_6,lyr_Lamas_7];
lyr_Distritos_Lamas_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'Nombre del Distrito', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'Videos': 'Video Informativo', 'Wikipedia': 'Información del Distrito', 'Gob_Regional': 'Informacion Gubernamental', 'Imagen': 'Ubicación del Distrito', });
lyr_Centros_educativos_6.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre Centro Educativo', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Nombre del Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'NIVEL', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Lamas_7.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_Distritos_Lamas_5.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'IDDIST': 'Hidden', 'IDDPTO': 'Hidden', 'IDPROV': 'Hidden', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'Hidden', 'NOMBDEP': 'Hidden', 'DCTO': 'Hidden', 'LEY': 'Hidden', 'FECHA': 'Hidden', 'NOM_CAP': 'Hidden', 'SHAPE_LENG': 'Hidden', 'SHAPE_AREA': 'Hidden', 'SHAPE_LE_1': 'Hidden', 'SHAPE_AR_1': 'Hidden', 'AREA_MINAM': 'Hidden', 'Videos': 'TextEdit', 'Wikipedia': 'TextEdit', 'Gob_Regional': 'TextEdit', 'Imagen': 'ExternalResource', });
lyr_Centros_educativos_6.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'Hidden', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'Hidden', 'Departamento': 'Hidden', 'Provincia': 'Hidden', 'Distrito': 'Hidden', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'Hidden', 'Centro Poblado': 'Hidden', 'Código Centro Poblado': 'Hidden', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'Hidden', 'Altitud': 'Hidden', 'Fuente de coordenadas': 'Hidden', });
lyr_Lamas_7.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_Distritos_Lamas_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'IDDIST': 'no label', 'IDDPTO': 'no label', 'IDPROV': 'no label', 'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'no label', 'NOMBDEP': 'no label', 'DCTO': 'no label', 'LEY': 'no label', 'FECHA': 'no label', 'NOM_CAP': 'no label', 'SHAPE_LENG': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LE_1': 'no label', 'SHAPE_AR_1': 'no label', 'AREA_MINAM': 'no label', 'Videos': 'header label - always visible', 'Wikipedia': 'header label - always visible', 'Gob_Regional': 'header label - always visible', 'Imagen': 'header label - always visible', });
lyr_Centros_educativos_6.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'header label - always visible', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'header label - always visible', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'header label - always visible', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_Lamas_7.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_Lamas_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});