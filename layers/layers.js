var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" /> Departamento'
            });
var format_PROV_MADREDEDIOS_2 = new ol.format.GeoJSON();
var features_PROV_MADREDEDIOS_2 = format_PROV_MADREDEDIOS_2.readFeatures(json_PROV_MADREDEDIOS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROV_MADREDEDIOS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROV_MADREDEDIOS_2.addFeatures(features_PROV_MADREDEDIOS_2);
var lyr_PROV_MADREDEDIOS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROV_MADREDEDIOS_2, 
                style: style_PROV_MADREDEDIOS_2,
                popuplayertitle: 'PROV_MADRE DE DIOS',
                interactive: true,
                title: '<img src="styles/legend/PROV_MADREDEDIOS_2.png" /> PROV_MADRE DE DIOS'
            });
var format_RIOS_MADREDEDIOS_3 = new ol.format.GeoJSON();
var features_RIOS_MADREDEDIOS_3 = format_RIOS_MADREDEDIOS_3.readFeatures(json_RIOS_MADREDEDIOS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RIOS_MADREDEDIOS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RIOS_MADREDEDIOS_3.addFeatures(features_RIOS_MADREDEDIOS_3);
var lyr_RIOS_MADREDEDIOS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RIOS_MADREDEDIOS_3, 
                style: style_RIOS_MADREDEDIOS_3,
                popuplayertitle: 'RIOS_MADRE DE DIOS',
                interactive: true,
                title: '<img src="styles/legend/RIOS_MADREDEDIOS_3.png" /> RIOS_MADRE DE DIOS'
            });
var format_CARRETERAS_MADREDEDIOS_4 = new ol.format.GeoJSON();
var features_CARRETERAS_MADREDEDIOS_4 = format_CARRETERAS_MADREDEDIOS_4.readFeatures(json_CARRETERAS_MADREDEDIOS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CARRETERAS_MADREDEDIOS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CARRETERAS_MADREDEDIOS_4.addFeatures(features_CARRETERAS_MADREDEDIOS_4);
var lyr_CARRETERAS_MADREDEDIOS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CARRETERAS_MADREDEDIOS_4, 
                style: style_CARRETERAS_MADREDEDIOS_4,
                popuplayertitle: 'CARRETERAS_MADRE DE DIOS',
                interactive: true,
                title: '<img src="styles/legend/CARRETERAS_MADREDEDIOS_4.png" /> CARRETERAS_MADRE DE DIOS'
            });
var format_IE_MADREDEDIOS_5 = new ol.format.GeoJSON();
var features_IE_MADREDEDIOS_5 = format_IE_MADREDEDIOS_5.readFeatures(json_IE_MADREDEDIOS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IE_MADREDEDIOS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IE_MADREDEDIOS_5.addFeatures(features_IE_MADREDEDIOS_5);
var lyr_IE_MADREDEDIOS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IE_MADREDEDIOS_5, 
                style: style_IE_MADREDEDIOS_5,
                popuplayertitle: 'IE_MADRE DE DIOS',
                interactive: true,
                title: '<img src="styles/legend/IE_MADREDEDIOS_5.png" /> IE_MADRE DE DIOS'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_PROV_MADREDEDIOS_2.setVisible(true);lyr_RIOS_MADREDEDIOS_3.setVisible(true);lyr_CARRETERAS_MADREDEDIOS_4.setVisible(true);lyr_IE_MADREDEDIOS_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_PROV_MADREDEDIOS_2,lyr_RIOS_MADREDEDIOS_3,lyr_CARRETERAS_MADREDEDIOS_4,lyr_IE_MADREDEDIOS_5];
lyr_Departamento_1.set('fieldAliases', {'NOMBDEP': 'INFORMACION DEL DEPARTAMENTO', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'VIDEOS': 'VIDEO INFORMATIVO', 'WIKIPEDIA': 'INFORMACION DEL DEPARTAMENTO', 'IMAGENES': 'IMAGEN DEL DEPARTAMENTO', });
lyr_PROV_MADREDEDIOS_2.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'videos': 'videos', 'wikipedia': 'wikipedia', 'imagenes': 'imagenes', });
lyr_RIOS_MADREDEDIOS_3.set('fieldAliases', {'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_CARRETERAS_MADREDEDIOS_4.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_IE_MADREDEDIOS_5.set('fieldAliases', {'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_Departamento_1.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDDP': 'Hidden', 'HECTARES': 'Hidden', 'VIDEOS': 'TextEdit', 'WIKIPEDIA': 'TextEdit', 'IMAGENES': 'TextEdit', });
lyr_PROV_MADREDEDIOS_2.set('fieldImages', {'COUNT': '', 'FIRST_IDPR': '', 'NOMBPROV': '', 'FIRST_NOMB': '', 'LAST_DCTO': '', 'LAST_LEY': '', 'FIRST_FECH': '', 'LAST_FECHA': '', 'MIN_SHAPE_': '', 'ha': '', 'videos': '', 'wikipedia': '', 'imagenes': '', });
lyr_RIOS_MADREDEDIOS_3.set('fieldImages', {'Rasgo_Prin': '', 'Rasgo_Secu': '', 'Nombre': '', 'Longitud': '', });
lyr_CARRETERAS_MADREDEDIOS_4.set('fieldImages', {'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_IE_MADREDEDIOS_5.set('fieldImages', {'CODLOCAL': '', 'NOMCPSIG': '', 'FUENTE_LOC': '', 'FTE_LOCD': '', 'X_LONGITUD': '', 'Y_LATITUD': '', 'CORD_YX': '', 'NALT_LOCAL': '', 'CEN_EDU_L': '', 'CODCPSIG': '', });
lyr_Departamento_1.set('fieldLabels', {'NOMBDEP': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDDP': 'header label - always visible', 'HECTARES': 'header label - always visible', 'VIDEOS': 'header label - always visible', 'WIKIPEDIA': 'header label - always visible', 'IMAGENES': 'header label - always visible', });
lyr_PROV_MADREDEDIOS_2.set('fieldLabels', {'COUNT': 'header label - always visible', 'FIRST_IDPR': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'header label - always visible', 'LAST_DCTO': 'header label - always visible', 'LAST_LEY': 'header label - always visible', 'FIRST_FECH': 'header label - visible with data', 'LAST_FECHA': 'header label - visible with data', 'MIN_SHAPE_': 'header label - visible with data', 'ha': 'header label - visible with data', 'videos': 'header label - visible with data', 'wikipedia': 'header label - visible with data', 'imagenes': 'header label - visible with data', });
lyr_RIOS_MADREDEDIOS_3.set('fieldLabels', {'Rasgo_Prin': 'header label - always visible', 'Rasgo_Secu': 'header label - always visible', 'Nombre': 'header label - always visible', 'Longitud': 'header label - always visible', });
lyr_CARRETERAS_MADREDEDIOS_4.set('fieldLabels', {'RODADURA': 'header label - always visible', 'COD_DS11': 'header label - always visible', 'COD_DS12': 'header label - always visible', 'TRAY_DS12': 'header label - always visible', 'TRAY_DS11': 'header label - always visible', 'UBIGEO': 'header label - always visible', 'DEP': 'header label - always visible', 'PROV': 'header label - always visible', 'COD_DEP': 'header label - always visible', 'COD_PROV': 'header label - always visible', 'LONG_KM': 'header label - always visible', 'OBS': 'header label - always visible', 'SENTIDO': 'header label - always visible', 'BASE': 'header label - always visible', 'DATA': 'header label - always visible', 'FECHA_ACTU': 'header label - always visible', 'FUENTE': 'header label - always visible', 'COD_RODADU': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'CAPITAL': 'header label - always visible', });
lyr_IE_MADREDEDIOS_5.set('fieldLabels', {'CODLOCAL': 'header label - always visible', 'NOMCPSIG': 'header label - always visible', 'FUENTE_LOC': 'header label - always visible', 'FTE_LOCD': 'no label', 'X_LONGITUD': 'no label', 'Y_LATITUD': 'no label', 'CORD_YX': 'no label', 'NALT_LOCAL': 'header label - always visible', 'CEN_EDU_L': 'header label - always visible', 'CODCPSIG': 'header label - always visible', });
lyr_IE_MADREDEDIOS_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});